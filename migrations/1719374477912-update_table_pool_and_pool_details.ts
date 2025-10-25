import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateTablePoolAndPoolDetails1719374477912 implements MigrationInterface {
  name = 'UpdateTablePoolAndPoolDetails1719374477912';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "starting_balances"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "chain"`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "starting_balance" numeric(20,2)`);
    await queryRunner.query(
      `ALTER TABLE "pool_details" ADD "starting_balance_collateral" numeric(20,2)`,
    );
    await queryRunner.query(`ALTER TABLE "pools" ADD "chain_token" jsonb`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "chain_collateral" jsonb`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "has_liquidity" boolean`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "target_network" integer`);
    await queryRunner.query(`ALTER TABLE "pools" ALTER COLUMN "contract_address" SET NOT NULL`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" ALTER COLUMN "contract_address" DROP NOT NULL`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "target_network"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "has_liquidity"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "chain_collateral"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "chain_token"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "starting_balance_collateral"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "starting_balance"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "chain" jsonb`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "starting_balances" numeric(20,2)`);
  }
}
