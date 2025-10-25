import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddTokenAmountColumnIntoTradesTable1718262184812 implements MigrationInterface {
  name = 'AddTokenAmountColumnIntoTradesTable1718262184812';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "trade_amount"`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "trade_price"`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "trade_name"`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "trade_id" character varying`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "token_amount" character varying`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "collateral_amount" character varying`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "contract_address" character varying`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "contract_address"`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "collateral_amount"`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "token_amount"`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "trade_id"`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "trade_name" character varying`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "trade_price" numeric(20,10)`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "trade_amount" numeric(20,10)`);
  }
}
