import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTableCuratorAndUpdateRelatedTable1718006306025 implements MigrationInterface {
  name = 'CreateTableCuratorAndUpdateRelatedTable1718006306025';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "curators" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "avatar" character varying NOT NULL, "bio" character varying NOT NULL, "social_links" jsonb, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_3b54b0e2d17cf411915da8d385a" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "pools" ADD CONSTRAINT "FK_2c2c56ab68bedc491012b64b2eb" FOREIGN KEY ("curator_id") REFERENCES "curators"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP CONSTRAINT "FK_2c2c56ab68bedc491012b64b2eb"`);
    await queryRunner.query(`DROP TABLE "curators"`);
  }
}
