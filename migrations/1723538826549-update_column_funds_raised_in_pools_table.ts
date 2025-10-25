import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateColumnFundsRaisedInPoolsTable1723538826549 implements MigrationInterface {
  name = 'UpdateColumnFundsRaisedInPoolsTable1723538826549';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "funds_raised"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "funds_raised" character varying`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "funds_raised"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "funds_raised" numeric(18,8)`);
  }
}
