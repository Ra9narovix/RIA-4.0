-- CreateEnum
CREATE TYPE "BlogCategory" AS ENUM ('IOT', 'DIGITAL', 'AI', 'BLOCKCHAIN', 'INDUSTRY', 'BIG_DATA');

-- CreateTable
CREATE TABLE "blog_comments" (
    "id" TEXT NOT NULL,
    "postSlug" TEXT NOT NULL,
    "authorName" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "category" "BlogCategory" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "blog_comments_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "blog_comments_postSlug_idx" ON "blog_comments"("postSlug");

-- CreateIndex
CREATE INDEX "blog_comments_postSlug_category_idx" ON "blog_comments"("postSlug", "category");
