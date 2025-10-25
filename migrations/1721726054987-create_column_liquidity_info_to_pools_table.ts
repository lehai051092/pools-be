import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateColumnLiquidityInfoToPoolsTable1721726054987 implements MigrationInterface {
  name = 'CreateColumnLiquidityInfoToPoolsTable1721726054987';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" ADD "liquidity_info" jsonb`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "liquidity_info"`);
  }
}
