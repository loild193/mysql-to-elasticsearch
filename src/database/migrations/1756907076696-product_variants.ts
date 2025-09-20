import { MigrationInterface, QueryRunner } from 'typeorm'

export class ProductVariants1756907076696 implements MigrationInterface {
    private readonly tableName = 'product_variants'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
        CREATE TABLE ${this.tableName} (
            id BIGINT AUTO_INCREMENT NOT NULL,
            sku VARCHAR(191) NOT NULL,
            price DECIMAL(12, 2) NOT NULL,
            stock_quantity INTEGER NOT NULL DEFAULT 0,
            product_id BIGINT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

            UNIQUE INDEX product_variant_sku_key(sku),
            INDEX product_variant_product_id_idx(product_id),
            PRIMARY KEY (id)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
      `)

        await queryRunner.query(`
        ALTER TABLE ${this.tableName} ADD CONSTRAINT product_variant_product_id_fkey FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT ON UPDATE CASCADE;
      `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE IF EXISTS ${this.tableName};
        `)
    }
}
