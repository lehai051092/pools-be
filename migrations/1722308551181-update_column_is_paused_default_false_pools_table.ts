import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateColumnIsPausedDefaultFalsePoolsTable1722308551181 implements MigrationInterface {
  name = 'UpdateColumnIsPausedDefaultFalsePoolsTable1722308551181';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" ALTER COLUMN "is_paused" SET DEFAULT false`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" ALTER COLUMN "is_paused" SET DEFAULT true`);
  }
}
