import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddColumnCustomTotalSupplyToTablePoolDetails1719381954732
  implements MigrationInterface
{
  name = 'AddColumnCustomTotalSupplyToTablePoolDetails1719381954732';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pool_details" ADD "custom_total_supply" numeric(20,2)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "custom_total_supply"`);
  }
}
