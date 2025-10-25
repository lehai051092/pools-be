import { MigrationInterface, QueryRunner } from 'typeorm';

export class TablePoolUpdateColumnCurator1717643549626 implements MigrationInterface {
  name = 'TablePoolUpdateColumnCurator1717643549626';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "curator"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "curator" jsonb`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "curator"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "curator" character varying`);
  }
}
