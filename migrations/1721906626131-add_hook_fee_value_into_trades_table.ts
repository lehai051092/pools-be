import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddHookFeeValueIntoTradesTable1721906626131 implements MigrationInterface {
  name = 'AddHookFeeValueIntoTradesTable1721906626131';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "trades" ADD "transaction_hash" character varying`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "amount_specified" character varying`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "zero_for_one" boolean`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "hook_fee" character varying`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "total_bips" character varying`);
    await queryRunner.query(`ALTER TABLE "trades" ALTER COLUMN "account" DROP NOT NULL`);
    await queryRunner.query(`ALTER TABLE "trades" ALTER COLUMN "trade_date" DROP NOT NULL`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "trades" ALTER COLUMN "trade_date" SET NOT NULL`);
    await queryRunner.query(`ALTER TABLE "trades" ALTER COLUMN "account" SET NOT NULL`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "total_bips"`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "hook_fee"`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "zero_for_one"`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "amount_specified"`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "transaction_hash"`);
  }
}
