-- CreateTable
CREATE TABLE "handphone" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "merek" VARCHAR(50) NOT NULL,
    "tipe" VARCHAR(100) NOT NULL,
    "ram_gb" INTEGER NOT NULL,
    "harga" DECIMAL(12,2) NOT NULL,
    "stok" INTEGER NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "handphone_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "handphone_user_id_idx" ON "handphone"("user_id");

-- AddForeignKey
ALTER TABLE "handphone" ADD CONSTRAINT "handphone_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
