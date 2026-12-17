-- CreateTable
CREATE TABLE "categories" (
    "id_category" SERIAL NOT NULL,
    "nama_kategori" VARCHAR(100) NOT NULL,
    "deskripsi" TEXT,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id_category")
);

-- CreateTable
CREATE TABLE "products" (
    "id_products" SERIAL NOT NULL,
    "id_category" INTEGER NOT NULL,
    "nama_produk" VARCHAR(150) NOT NULL,
    "harga" DECIMAL(12,2) NOT NULL,
    "status" VARCHAR(50) NOT NULL,
    "gambar" VARCHAR(255),

    CONSTRAINT "products_pkey" PRIMARY KEY ("id_products")
);

-- CreateTable
CREATE TABLE "orders" (
    "id_order" SERIAL NOT NULL,
    "id_user" INTEGER NOT NULL,
    "createdat" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "totalharga" DECIMAL(12,2) NOT NULL,
    "status" VARCHAR(50) NOT NULL,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("id_order")
);

-- CreateTable
CREATE TABLE "order_details" (
    "id_detail" SERIAL NOT NULL,
    "id_order" INTEGER NOT NULL,
    "id_product" INTEGER NOT NULL,
    "jumlah" INTEGER NOT NULL,
    "harga" DECIMAL(12,2) NOT NULL,
    "subtotal" DECIMAL(12,2) NOT NULL,

    CONSTRAINT "order_details_pkey" PRIMARY KEY ("id_detail")
);

-- CreateTable
CREATE TABLE "payments" (
    "id_payment" SERIAL NOT NULL,
    "id_order" INTEGER NOT NULL,
    "metode" VARCHAR(50) NOT NULL,
    "pembayaran" DECIMAL(12,2) NOT NULL,
    "jumlahbayar" DECIMAL(12,2) NOT NULL,
    "kembalian" DECIMAL(12,2) NOT NULL,
    "createdat" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payments_pkey" PRIMARY KEY ("id_payment")
);

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_id_category_fkey" FOREIGN KEY ("id_category") REFERENCES "categories"("id_category") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orders" ADD CONSTRAINT "orders_id_user_fkey" FOREIGN KEY ("id_user") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_details" ADD CONSTRAINT "order_details_id_order_fkey" FOREIGN KEY ("id_order") REFERENCES "orders"("id_order") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_details" ADD CONSTRAINT "order_details_id_product_fkey" FOREIGN KEY ("id_product") REFERENCES "products"("id_products") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payments" ADD CONSTRAINT "payments_id_order_fkey" FOREIGN KEY ("id_order") REFERENCES "orders"("id_order") ON DELETE CASCADE ON UPDATE CASCADE;
