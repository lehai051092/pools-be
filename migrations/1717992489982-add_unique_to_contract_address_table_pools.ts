import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUniqueToContractAddressTablePools1717992489982 implements MigrationInterface {
  name = 'AddUniqueToContractAddressTablePools1717992489982';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "pools" ADD CONSTRAINT "UQ_c30f435d0c33ab4a2f832f9e4c3" UNIQUE ("contract_address")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP CONSTRAINT "UQ_c30f435d0c33ab4a2f832f9e4c3"`);
  }
}
