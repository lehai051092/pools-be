import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateColumnTimestampToTimestampz1722414109154 implements MigrationInterface {
  name = 'UpdateColumnTimestampToTimestampz1722414109154';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "token_vesting_start"`);
    await queryRunner.query(
      `ALTER TABLE "pool_details" ADD "token_vesting_start" TIMESTAMP WITH TIME ZONE`,
    );
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "token_vesting_end"`);
    await queryRunner.query(
      `ALTER TABLE "pool_details" ADD "token_vesting_end" TIMESTAMP WITH TIME ZONE`,
    );
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "cliff_date"`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "cliff_date" TIMESTAMP WITH TIME ZONE`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "cliff_end_date"`);
    await queryRunner.query(
      `ALTER TABLE "pool_details" ADD "cliff_end_date" TIMESTAMP WITH TIME ZONE`,
    );
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "start_date"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "start_date" TIMESTAMP WITH TIME ZONE`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "end_date"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "end_date" TIMESTAMP WITH TIME ZONE`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "redeem_date"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "redeem_date" TIMESTAMP WITH TIME ZONE`);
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
