import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateEthersTable1721119518816 implements MigrationInterface {
  name = 'CreateEthersTable1721119518816';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "ethers" ("id" SERIAL NOT NULL, "ethbtc" character varying(255) NOT NULL, "ethbtc_timestamp" TIMESTAMP, "ethusd" character varying(255) NOT NULL, "ethusd_timestamp" TIMESTAMP, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_e665dc7f129a24ea5ed396a2267" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "ethers"`);
  }
}
