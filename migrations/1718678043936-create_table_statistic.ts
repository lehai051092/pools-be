import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTableStatistic1718678043936 implements MigrationInterface {
  name = 'CreateTableStatistic1718678043936';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "statistic" ("id" SERIAL NOT NULL, "total_buy" numeric(20,2) NOT NULL DEFAULT '0', "total_sell" numeric(20,2) NOT NULL DEFAULT '0', "total_fee" numeric(20,2) NOT NULL DEFAULT '0', "day" date NOT NULL, CONSTRAINT "PK_e3e6fd496e1988019d8a46749ae" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "statistic"`);
  }
}
