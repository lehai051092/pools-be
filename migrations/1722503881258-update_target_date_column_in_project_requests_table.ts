import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateTargetDateColumnInProjectRequestsTable1722503881258
  implements MigrationInterface
{
  name = 'UpdateTargetDateColumnInProjectRequestsTable1722503881258';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "trade_date"`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "trade_date" bigint`);
    await queryRunner.query(`ALTER TABLE "project_requests" DROP COLUMN "target_date"`);
    await queryRunner.query(`ALTER TABLE "project_requests" ADD "target_date" bigint`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "project_requests" DROP COLUMN "target_date"`);
    await queryRunner.query(`ALTER TABLE "project_requests" ADD "target_date" date`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "trade_date"`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "trade_date" TIMESTAMP`);
  }
}
