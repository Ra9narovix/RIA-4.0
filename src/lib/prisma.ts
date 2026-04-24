import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter });
}

/**
 * After `prisma generate`, the dev server can still hold an older PrismaClient
 * on `globalThis` that does not expose new models (e.g. `blogArticle`,
 * `blogComment`). Drop the cache so the next client matches the generated schema.
 */
function isStaleDevClient(client: PrismaClient | undefined): boolean {
  if (process.env.NODE_ENV === "production" || !client) return false;
  const p = client as { blogArticle?: unknown; blogComment?: unknown };
  return (
    typeof p.blogArticle === "undefined" ||
    typeof p.blogComment === "undefined"
  );
}

function getPrisma(): PrismaClient {
  if (isStaleDevClient(globalForPrisma.prisma)) {
    globalForPrisma.prisma = undefined;
  }
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaClient();
  }
  return globalForPrisma.prisma;
}

export const prisma = getPrisma();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
