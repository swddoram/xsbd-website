import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// TODO: add feature queries here as your schema grows.

// ─── 콘텐츠 데이터 영속성 함수 ──────────────────────────────────────────────
import fs from "fs/promises";
import path from "path";

const CONTENT_DATA_PATH = path.join(process.cwd(), "server", "content-data.json");

interface ContentData {
  products: any[];
  cases: any[];
  insights: any[];
  investorInfo: any;
}

// 기본 콘텐츠 데이터
const DEFAULT_CONTENT_DATA: ContentData = {
  products: [],
  cases: [],
  insights: [],
  investorInfo: {
    about: "XSBD는 차세대 게임 경험을 설계하는 게임 개발 동아리입니다.",
    contact: "contact@xsbd.com",
  },
};

/**
 * 콘텐츠 데이터 파일에서 읽기
 */
export async function loadContentData(): Promise<ContentData> {
  try {
    const data = await fs.readFile(CONTENT_DATA_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.warn("[Content] Failed to load content data, using defaults:", error);
    return DEFAULT_CONTENT_DATA;
  }
}

/**
 * 콘텐츠 데이터 파일에 저장
 */
export async function saveContentData(data: ContentData): Promise<void> {
  try {
    const dir = path.dirname(CONTENT_DATA_PATH);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(CONTENT_DATA_PATH, JSON.stringify(data, null, 2), "utf-8");
    console.log("[Content] Content data saved successfully");
  } catch (error) {
    console.error("[Content] Failed to save content data:", error);
    throw new Error("Failed to save content data");
  }
}

/**
 * 제품 데이터 저장
 */
export async function saveProducts(products: any[]): Promise<void> {
  const data = await loadContentData();
  data.products = products;
  await saveContentData(data);
}

/**
 * 사례연구 데이터 저장
 */
export async function saveCases(cases: any[]): Promise<void> {
  const data = await loadContentData();
  data.cases = cases;
  await saveContentData(data);
}

/**
 * 인사이트 데이터 저장
 */
export async function saveInsights(insights: any[]): Promise<void> {
  const data = await loadContentData();
  data.insights = insights;
  await saveContentData(data);
}

/**
 * 투자자 정보 저장
 */
export async function saveInvestorInfo(investorInfo: any): Promise<void> {
  const data = await loadContentData();
  data.investorInfo = investorInfo;
  await saveContentData(data);
}
