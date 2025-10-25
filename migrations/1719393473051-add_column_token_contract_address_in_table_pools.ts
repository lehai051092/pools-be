import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddColumnTokenContractAddressInTablePools1719393473051 implements MigrationInterface {
  name = 'AddColumnTokenContractAddressInTablePools1719393473051';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" ADD "token_contract_address" character varying`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "token_contract_address"`);
  }
}
