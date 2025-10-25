import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateNewInvestmentRoundsTable1718788186503 implements MigrationInterface {
  name = 'CreateNewInvestmentRoundsTable1718788186503';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "investment_rounds" ("id" SERIAL NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "pool_id" integer, CONSTRAINT "PK_cbaf9cd8a5f1ed3b47f4335e513" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "investment_rounds" ADD CONSTRAINT "FK_9dc7bc736a7b02580d01c5d1671" FOREIGN KEY ("pool_id") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "investment_rounds" DROP CONSTRAINT "FK_9dc7bc736a7b02580d01c5d1671"`,
    );
    await queryRunner.query(`DROP TABLE "investment_rounds"`);
  }
}
