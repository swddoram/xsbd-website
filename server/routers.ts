import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import fs from "fs/promises";
import path from "path";
import { getDb, saveProducts, saveCases, saveInsights, saveInvestorInfo } from "./db";
import { adminCredentials } from "../drizzle/schema";
import { eq } from "drizzle-orm";
import crypto from "crypto";
import { 
  fetchProjects, 
  fetchProjectDetail,
  fetchPortfolioCards,      // ← 추가
  fetchPortfolioDetail,     // ← 추가
  PORTFOLIO_REPO_URL        // ← 추가
} from './_core/github';

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // 관리자 인증 API
  admin: router({
    // 관리자 로그인
    login: publicProcedure
      .input(z.object({
        username: z.string().min(1),
        password: z.string().min(1),
      }))
      .mutation(async ({ input, ctx }) => {
        try {
          const db = await getDb();
          if (!db) throw new Error("Database not available");

          // 관리자 자격증명 조회
          const admin = await db
            .select()
            .from(adminCredentials)
            .where(eq(adminCredentials.username, input.username))
            .limit(1);

          if (admin.length === 0 || admin[0].isActive === 0) {
            throw new Error("Invalid credentials");
          }

          // 비밀번호 검증 (salt:hash 형식)
          const [salt, storedHash] = admin[0].passwordHash.split(':');
          if (!salt || !storedHash) {
            throw new Error("Invalid credentials");
          }

          const calculatedHash = crypto
            .pbkdf2Sync(input.password, salt, 1000, 64, 'sha512')
            .toString('hex');

          if (storedHash !== calculatedHash) {
            throw new Error("Invalid credentials");
          }

          // 세션에 관리자 정보 저장
          console.log('[Admin Login] Setting admin_token for user:', input.username);
          ctx.res.cookie("admin_token", JSON.stringify({ username: input.username, timestamp: Date.now() }), {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 24 * 60 * 60 * 1000, // 24시간
          });
          console.log('[Admin Login] Cookie set successfully');

          return {
            success: true,
            message: "Admin login successful",
          };
        } catch (error) {
          console.error("[Admin Login] Login failed:", error);
          throw new Error("Login failed");
        }
      }),

    // 관리자 로그아웃
    logout: publicProcedure.mutation(({ ctx }) => {
      ctx.res.clearCookie("admin_token");
      return { success: true };
    }),

    // 관리자 상태 확인
    status: publicProcedure.query(({ ctx }) => {
      const adminToken = ctx.req.cookies?.admin_token;
      console.log('[Admin Status] adminToken:', !!adminToken, 'cookies:', Object.keys(ctx.req.cookies || {}));
      return {
        isAdmin: !!adminToken,
      };
    }),
  }),

  // 콘텐츠 관리 API
  content: router({
    // 이미지 업로드
    uploadImage: protectedProcedure
      .input(z.object({
        filename: z.string(),
        base64: z.string(),
      }))
      .mutation(async ({ input, ctx }) => {
        try {
          // 관리자만 업로드 가능
          if (ctx.user?.role !== "admin") {
            throw new Error("Unauthorized");
          }

          // 이미지 저장
          const uploadsDir = path.join(process.cwd(), "client/public/uploads");
          await fs.mkdir(uploadsDir, { recursive: true });

          const timestamp = Date.now();
          const filename = `${timestamp}-${input.filename}`;
          const filepath = path.join(uploadsDir, filename);

          // Base64를 버퍼로 변환
          const buffer = Buffer.from(input.base64, "base64");
          await fs.writeFile(filepath, buffer);

          return {
            success: true,
            url: `/uploads/${filename}`,
            filename,
          };
        } catch (error) {
          console.error("Upload failed:", error);
          throw new Error("Upload failed");
        }
      }),

    // 제품 저장
    saveProducts: publicProcedure
      .input(z.array(z.any()))
      .mutation(async ({ input }) => {
        try {
          await saveProducts(input);
          return { success: true };
        } catch (error) {
          throw new Error("Failed to save products");
        }
      }),

    // 사례연구 저장
    saveCases: publicProcedure
      .input(z.array(z.any()))
      .mutation(async ({ input }) => {
        try {
          await saveCases(input);
          return { success: true };
        } catch (error) {
          throw new Error("Failed to save cases");
        }
      }),

    // 인사이트 저장
    saveInsights: publicProcedure
      .input(z.array(z.any()))
      .mutation(async ({ input }) => {
        try {
          await saveInsights(input);
          return { success: true };
        } catch (error) {
          throw new Error("Failed to save insights");
        }
      }),

    // 투자자 정보 저장
    saveInvestorInfo: publicProcedure
      .input(z.any())
      .mutation(async ({ input }) => {
        try {
          await saveInvestorInfo(input);
          return { success: true };
        } catch (error) {
          throw new Error("Failed to save investor info");
        }
      }),
  }),

  // GitHub 크롤링 API
  github: router({
    // 프로젝트 목록 가져오기
    getProjects: publicProcedure
      .input(z.void())
      .query(async () => {
        try {
          const projects = await fetchProjects();
          return {
            success: true,
            data: projects,
          };
        } catch (error) {
          console.error('[API] Failed to get projects:', error);
          return {
            success: false,
            data: [],
            error: 'Failed to fetch projects from GitHub',
          };
        }
      }),

    // 프로젝트 상세 내용 가져오기 (README.md 전체)
    getProjectDetail: publicProcedure
      .input(z.object({
        repoName: z.string(),
      }))
      .query(async ({ input }) => {
        try {
          const readmeContent = await fetchProjectDetail(input.repoName);
          return {
            success: true,
            data: readmeContent,
          };
        } catch (error) {
          console.error('[API] Failed to get project detail:', error);
          return {
            success: false,
            data: '',
            error: 'Failed to fetch project details from GitHub',
          };
        }
      }),
  }),

  portfolio: router({
    getCards: publicProcedure
      .query(async () => {
        try {
          const cards = await fetchPortfolioCards(PORTFOLIO_REPO_URL);
          return { success: true, data: cards };
        } catch (error) {
          return { success: false, data: [], error: 'Failed to fetch portfolio cards' };
        }
      }),
    
    getDetail: publicProcedure
      .input(z.object({ fileName: z.string() }))
      .query(async ({ input }) => {
        try {
          const content = await fetchPortfolioDetail(PORTFOLIO_REPO_URL, input.fileName);
          return { success: true, data: content };
        } catch (error) {
          return { success: false, data: '', error: 'Failed to fetch portfolio detail' };
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;