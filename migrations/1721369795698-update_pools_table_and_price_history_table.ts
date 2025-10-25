import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdatePoolsTableAndPriceHistoryTable1721369795698 implements MigrationInterface {
  name = 'UpdatePoolsTableAndPriceHistoryTable1721369795698';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "price_history" DROP CONSTRAINT "FK_0ac3b53913d889353df16378027"`,
    );
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "pool_id"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "price"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "date"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "pool_key" character varying`);
    await queryRunner.query(
      `ALTER TABLE "pools" ADD CONSTRAINT "UQ_11845b560151f0c26efe0ff195c" UNIQUE ("pool_key")`,
    );
    await queryRunner.query(`ALTER TABLE "pools" ADD "redeem_date" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "tick_spacing" numeric(20,2)`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "transaction_id" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token_id" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token_name" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token_symbol" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "decimals" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "token_price" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "sqrt_price" character varying`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "created_at_timestamp" TIMESTAMP`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "created_at_timestamp"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "sqrt_price"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token_price"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "decimals"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token_symbol"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token_name"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "token_id"`);
    await queryRunner.query(`ALTER TABLE "price_history" DROP COLUMN "transaction_id"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "tick_spacing"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "redeem_date"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP CONSTRAINT "UQ_11845b560151f0c26efe0ff195c"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "pool_key"`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "date" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "price" numeric(20,10)`);
    await queryRunner.query(`ALTER TABLE "price_history" ADD "pool_id" integer`);
    await queryRunner.query(
      `ALTER TABLE "price_history" ADD CONSTRAINT "FK_0ac3b53913d889353df16378027" FOREIGN KEY ("pool_id") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }
}
