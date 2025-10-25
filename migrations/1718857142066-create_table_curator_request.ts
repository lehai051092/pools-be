import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTableCuratorRequest1718857142066 implements MigrationInterface {
  name = 'CreateTableCuratorRequest1718857142066';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TYPE "public"."curator_requests_type_enum" AS ENUM('1', '2')`);
    await queryRunner.query(
      `CREATE TABLE "curator_requests" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "organization" character varying NOT NULL, "type" "public"."curator_requests_type_enum" NOT NULL DEFAULT '1', "social_links" jsonb NOT NULL, "services" character varying NOT NULL, "refer_user" character varying NOT NULL, "interested_by" character varying NOT NULL, "contribution" character varying NOT NULL, "experience" character varying NOT NULL, "description" character varying NOT NULL, "wallet_address" character varying NOT NULL, "accept_term" boolean NOT NULL, "email_address" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_a42961f0413d7a3093ef7772e8b" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "curator_requests"`);
    await queryRunner.query(`DROP TYPE "public"."curator_requests_type_enum"`);
  }
}
