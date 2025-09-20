import { MigrationInterface, QueryRunner } from 'typeorm'

export class OptionValues1756907096727 implements MigrationInterface {
    private readonly tableName = 'option_values'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
        CREATE TABLE ${this.tableName} (
            id BIGINT AUTO_INCREMENT NOT NULL,
            value VARCHAR(100) NOT NULL,
            option_id BIGINT NOT NULL,
            synonym JSON,

            UNIQUE INDEX option_value_option_id_value_key(option_id, value),
            PRIMARY KEY (id)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
      `)

        await queryRunner.query(`
        ALTER TABLE ${this.tableName} ADD CONSTRAINT option_value_option_id_fkey FOREIGN KEY (option_id) REFERENCES options(id) ON DELETE RESTRICT ON UPDATE CASCADE;
      `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE IF EXISTS ${this.tableName};
        `)
    }
}
