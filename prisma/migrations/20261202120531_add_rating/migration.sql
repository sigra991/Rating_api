-- CreateTable
CREATE TABLE "Rating" (
    "id" TEXT NOT NULL,
    "coment" TEXT NOT NULL,
    "userRating" TEXT NOT NULL,
    "posting" TEXT NOT NULL,

    CONSTRAINT "Rating_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Rating" ADD CONSTRAINT "Rating_userRating_fkey" FOREIGN KEY ("userRating") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rating" ADD CONSTRAINT "Rating_posting_fkey" FOREIGN KEY ("posting") REFERENCES "Post"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
