import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddNewColumnsInPoolDetailsTable1722930569051 implements MigrationInterface {
  name = 'AddNewColumnsInPoolDetailsTable1722930569051';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "current_balance" numeric(36,18)`);
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "token_release" numeric(36,18)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "token_release"`);
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "current_balance"`);
  }
}
