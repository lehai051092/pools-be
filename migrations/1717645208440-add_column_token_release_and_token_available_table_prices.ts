import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddColumnTokenReleaseAndTokenAvailableTablePrices1717645208440
  implements MigrationInterface
{
  name = 'AddColumnTokenReleaseAndTokenAvailableTablePrices1717645208440';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "prices" ADD "token_release" numeric(20,2)`);
    await queryRunner.query(`ALTER TABLE "prices" ADD "token_available" numeric(20,2)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "prices" DROP COLUMN "token_available"`);
    await queryRunner.query(`ALTER TABLE "prices" DROP COLUMN "token_release"`);
  }
}
