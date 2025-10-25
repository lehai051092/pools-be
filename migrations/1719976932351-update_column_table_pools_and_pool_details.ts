import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateColumnTablePoolsAndPoolDetails1719976932351 implements MigrationInterface {
  name = 'UpdateColumnTablePoolsAndPoolDetails1719976932351';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "start_weight"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "end_weight"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "start_weight_collateral"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "end_weight_collateral"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "starting_balance_collateral"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "custom_total_supply"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "has_liquidity"`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "min_price" numeric(20,2)`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "max_price" numeric(20,2)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "max_price"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "min_price"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "has_liquidity" boolean`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "custom_total_supply" numeric(20,2)`);
    await queryRunner.query(
      `ALTER TABLE "pool_details" ADD "starting_balance_collateral" numeric(20,2)`,
    );
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "end_weight_collateral" numeric(5,2)`);
    await queryRunner.query(
      `ALTER TABLE "pool_details" ADD "start_weight_collateral" numeric(5,2)`,
    );
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "end_weight" numeric(5,2)`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "start_weight" numeric(5,2)`);
  }
}
