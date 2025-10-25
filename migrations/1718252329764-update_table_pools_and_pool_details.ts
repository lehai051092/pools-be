import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateTablePoolsAndPoolDetails1718252329764 implements MigrationInterface {
  name = 'UpdateTablePoolsAndPoolDetails1718252329764';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" RENAME COLUMN "key_term" TO "logo_url"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "duration_start_date"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "duration_end_date"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "current_balances"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "project_token_release"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "swap_fee"`);
    await queryRunner.query(
      `ALTER TABLE "pool_details" ADD "start_weight_collateral" numeric(5,2)`,
    );
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "end_weight_collateral" numeric(5,2)`);
    await queryRunner.query(`ALTER TABLE "pools" ALTER COLUMN "logo_url" SET NOT NULL`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" ALTER COLUMN "logo_url" DROP NOT NULL`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "end_weight_collateral"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "start_weight_collateral"`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "swap_fee" numeric(20,2)`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "project_token_release" numeric(20,2)`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "current_balances" numeric(20,2)`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "duration_end_date" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "duration_start_date" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "pools" RENAME COLUMN "logo_url" TO "key_term"`);
  }
}
