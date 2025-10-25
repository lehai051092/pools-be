import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdatePriceHistoryTablePart21721641393929 implements MigrationInterface {
  name = 'UpdatePriceHistoryTablePart21721641393929';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token_price"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "decimals"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token_symbol"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token_name"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token_id"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "transaction_id"`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "contract_address" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token0_price" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token1_price" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token0_name" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token0_symbol" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token1_name" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token1_symbol" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "calculated_price" character varying`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "calculated_price"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token1_symbol"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token1_name"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token0_symbol"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token0_name"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token1_price"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token0_price"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "contract_address"`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "transaction_id" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token_id" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token_name" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token_symbol" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "decimals" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token_price" character varying`);
  }
}
