import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateColumnIsPausedInPoolsTable1721616060534 implements MigrationInterface {
  name = 'CreateColumnIsPausedInPoolsTable1721616060534';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" ADD "is_paused" boolean NOT NULL DEFAULT false`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "is_paused"`);
  }
}
