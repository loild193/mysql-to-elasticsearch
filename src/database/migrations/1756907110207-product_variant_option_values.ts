import { MigrationInterface, QueryRunner } from 'typeorm'

export class ProductVariantOptionValues1756907110207 implements MigrationInterface {
    private readonly tableName = 'product_variant_option_values'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
        CREATE TABLE ${this.tableName} (
            product_variant_id BIGINT NOT NULL,
            option_value_id BIGINT NOT NULL,

            PRIMARY KEY (product_variant_id, option_value_id)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
      `)

        await queryRunner.query(`
        ALTER TABLE ${this.tableName} ADD CONSTRAINT product_variant_option_value_product_variant_id_fkey FOREIGN KEY (product_variant_id) REFERENCES product_variants(id) ON DELETE CASCADE ON UPDATE CASCADE;
      `)

        await queryRunner.query(`
        ALTER TABLE ${this.tableName} ADD CONSTRAINT product_variant_option_value_option_value_id_fkey FOREIGN KEY (option_value_id) REFERENCES option_values(id) ON DELETE CASCADE ON UPDATE CASCADE;
      `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE IF EXISTS ${this.tableName};
        `)
    }
}
