import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import fs from "fs/promises";
import path from "path";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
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
  }),
});

export type AppRouter = typeof appRouter;
