import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateColumnPoolKeyInPoolsTable1721381184273 implements MigrationInterface {
  name = 'UpdateColumnPoolKeyInPoolsTable1721381184273';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "tick_spacing"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP CONSTRAINT "UQ_11845b560151f0c26efe0ff195c"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "pool_key"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "pool_key" jsonb`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "pool_key"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "pool_key" character varying`);
    await queryRunner.query(
      `ALTER TABLE "pools" ADD CONSTRAINT "UQ_11845b560151f0c26efe0ff195c" UNIQUE ("pool_key")`,
    );
    await queryRunner.query(`ALTER TABLE "pools" ADD "tick_spacing" numeric(20,2)`);
  }
}
