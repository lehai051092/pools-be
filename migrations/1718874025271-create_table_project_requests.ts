import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTableProjectRequests1718874025271 implements MigrationInterface {
  name = 'CreateTableProjectRequests1718874025271';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."project_requests_marketing_type_enum" AS ENUM('1', '2', '3', '4', '5', '6', '7', '8', '9', '10')`,
    );
    await queryRunner.query(
      `CREATE TABLE "project_requests" ("id" SERIAL NOT NULL, "project_name" character varying NOT NULL, "social_links" jsonb NOT NULL, "target_date" date NOT NULL, "target_raise" character varying NOT NULL, "pitch_deck" character varying NOT NULL, "product_doc" character varying NOT NULL, "available_percent" character varying NOT NULL, "support_doc" character varying NOT NULL, "marketing_type" "public"."project_requests_marketing_type_enum" NOT NULL DEFAULT '1', "contacts" jsonb NOT NULL, "email_address" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_823e3ef5750d70abfbb943ee4ff" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "project_requests"`);
    await queryRunner.query(`DROP TYPE "public"."project_requests_marketing_type_enum"`);
  }
}
