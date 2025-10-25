import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateColumnsTypeDateToTypeBigint1722427462306 implements MigrationInterface {
  name = 'UpdateColumnsTypeDateToTypeBigint1722427462306';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "token_vesting_start"`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "token_vesting_start" bigint`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "token_vesting_end"`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "token_vesting_end" bigint`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "cliff_date"`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "cliff_date" bigint`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "cliff_end_date"`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "cliff_end_date" bigint`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "start_date"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "start_date" bigint`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "end_date"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "end_date" bigint`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "redeem_date"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "redeem_date" bigint`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "redeem_date"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "redeem_date" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "end_date"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "end_date" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "start_date"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "start_date" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "cliff_end_date"`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "cliff_end_date" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "cliff_date"`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "cliff_date" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "token_vesting_end"`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "token_vesting_end" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "token_vesting_start"`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "token_vesting_start" TIMESTAMP`);
  }
}
