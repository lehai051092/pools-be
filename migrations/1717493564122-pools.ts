import { MigrationInterface, QueryRunner } from 'typeorm';

export class Pools1717493564122 implements MigrationInterface {
  name = 'Pools1717493564122';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" ADD "contract_address" character varying`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "key_term" character varying`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "key_term"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "contract_address"`);
  }
}
