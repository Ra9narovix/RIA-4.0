-- CreateEnum
CREATE TYPE "QuizRetakeRequestStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateTable
CREATE TABLE "quiz_retake_requests" (
    "id" TEXT NOT NULL,
    "quizId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "status" "QuizRetakeRequestStatus" NOT NULL DEFAULT 'PENDING',
    "reason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt" TIMESTAMP(3),
    "reviewedBy" TEXT,

    CONSTRAINT "quiz_retake_requests_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "quiz_retake_requests_quizId_userId_status_idx" ON "quiz_retake_requests"("quizId", "userId", "status");

-- AddForeignKey
ALTER TABLE "quiz_retake_requests" ADD CONSTRAINT "quiz_retake_requests_quizId_fkey" FOREIGN KEY ("quizId") REFERENCES "quizzes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_retake_requests" ADD CONSTRAINT "quiz_retake_requests_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

