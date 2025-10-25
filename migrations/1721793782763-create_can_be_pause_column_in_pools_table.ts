import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCanBePauseColumnInPoolsTable1721793782763 implements MigrationInterface {
  name = 'CreateCanBePauseColumnInPoolsTable1721793782763';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "pools" ADD "can_be_paused" boolean NOT NULL DEFAULT true`,
    );
    await queryRunner.query(`ALTER TABLE "pools" ALTER COLUMN "is_paused" SET DEFAULT true`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" ALTER COLUMN "is_paused" SET DEFAULT false`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "can_be_paused"`);
  }
}
