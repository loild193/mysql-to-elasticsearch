import { MigrationInterface, QueryRunner } from 'typeorm'

export class Options1756907093148 implements MigrationInterface {
    private readonly tableName = 'options'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
        CREATE TABLE ${this.tableName} (
            id BIGINT AUTO_INCREMENT NOT NULL,
            name VARCHAR(100) NOT NULL,

            UNIQUE INDEX option_name_key(name),
            PRIMARY KEY (id)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
      `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE IF EXISTS ${this.tableName};
        `)
    }
}
