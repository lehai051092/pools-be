import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTypeColumnEthersTable1721378748163 implements MigrationInterface {
  name = 'CreateTypeColumnEthersTable1721378748163';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "ethers" ADD "type" character varying`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "ethers" DROP COLUMN "type"`);
  }
}
