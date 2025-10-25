import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateTablePoolsAndPoolDetails1718174363966 implements MigrationInterface {
  name = 'UpdateTablePoolsAndPoolDetails1718174363966';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pool_details" DROP COLUMN "curator_name"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "live_until"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "opens_on"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "end_date" TIMESTAMP`);
    await queryRunner.query(
      `CREATE TYPE "public"."pools_category_enum" AS ENUM('defi', 'gaming', 'nft', 'infra', 'wallet', 'other')`,
    );
    await queryRunner.query(
      `ALTER TABLE "pools" ADD "category" "public"."pools_category_enum" NOT NULL DEFAULT 'defi'`,
    );
    await queryRunner.query(`ALTER TABLE "pools" ADD "accept_term" boolean NOT NULL`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "status"`);
    await queryRunner.query(
      `CREATE TYPE "public"."pools_status_enum" AS ENUM('live', 'upcoming', 'complete')`,
    );
    await queryRunner.query(
      `ALTER TABLE "pools" ADD "status" "public"."pools_status_enum" NOT NULL DEFAULT 'live'`,
    );
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "chain"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "chain" jsonb`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "chain"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "chain" character varying NOT NULL`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "status"`);
    await queryRunner.query(`DROP TYPE "public"."pools_status_enum"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "status" character varying NOT NULL`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "accept_term"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "category"`);
    await queryRunner.query(`DROP TYPE "public"."pools_category_enum"`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "end_date"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "opens_on" TIMESTAMP`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "live_until" TIMESTAMP`);
    await queryRunner.query(
      `ALTER TABLE "pool_details" ADD "curator_name" character varying(255) NOT NULL`,
    );
  }
}
