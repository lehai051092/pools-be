import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeStructurePriceHistoryTable1721880171584 implements MigrationInterface {
  name = 'ChangeStructurePriceHistoryTable1721880171584';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "sqrt_price"`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "pool_hour_id" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "period_start_unix" bigint`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "created_at_timestamp"`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "created_at_timestamp" bigint`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "created_at_timestamp"`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "created_at_timestamp" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "period_start_unix"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "pool_hour_id"`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "sqrt_price" character varying`);
  }
}
