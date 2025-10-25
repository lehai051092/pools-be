import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTableBugReport1718871092018 implements MigrationInterface {
  name = 'CreateTableBugReport1718871092018';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."bug_reports_browser_enum" AS ENUM('firefox', 'edge', 'chrome', 'arc', 'opera', 'other', 'na')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."bug_reports_device_os_enum" AS ENUM('windows', 'macos', 'ios', 'android', 'chromebook', 'linux', 'other')`,
    );
    await queryRunner.query(
      `CREATE TABLE "bug_reports" ("id" SERIAL NOT NULL, "discord" character varying NOT NULL, "description" character varying NOT NULL, "browser" "public"."bug_reports_browser_enum" NOT NULL DEFAULT 'chrome', "device_os" "public"."bug_reports_device_os_enum" NOT NULL DEFAULT 'windows', "email_address" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_ad13bef7131f2fed8b2fb9fbb00" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "bug_reports"`);
    await queryRunner.query(`DROP TYPE "public"."bug_reports_device_os_enum"`);
    await queryRunner.query(`DROP TYPE "public"."bug_reports_browser_enum"`);
  }
}
