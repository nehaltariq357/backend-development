-- CreateTable
CREATE TABLE "Users1" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Users1_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Post1" (
    "id" SERIAL NOT NULL,
    "bio" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,

    CONSTRAINT "Post1_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Post1" ADD CONSTRAINT "Post1_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Users1"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
