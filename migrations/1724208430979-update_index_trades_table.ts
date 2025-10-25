import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateIndexTradesTable1724208430979 implements MigrationInterface {
  name = 'UpdateIndexTradesTable1724208430979';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TYPE "public"."pools_status_enum" RENAME TO "pools_status_enum_old"`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."pools_status_enum" AS ENUM('live', 'upcoming', 'completed')`,
    );
    await queryRunner.query(`ALTER TABLE "pools" ALTER COLUMN "status" DROP DEFAULT`);
    await queryRunner.query(
      `ALTER TABLE "pools" ALTER COLUMN "status" TYPE "public"."pools_status_enum" USING "status"::"text"::"public"."pools_status_enum"`,
    );
    await queryRunner.query(`ALTER TABLE "pools" ALTER COLUMN "status" SET DEFAULT 'live'`);
    await queryRunner.query(`DROP TYPE "public"."pools_status_enum_old"`);
    await queryRunner.query(
      `ALTER TYPE "public"."trades_trade_type_enum" RENAME TO "trades_trade_type_enum_old"`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."trades_trade_type_enum" AS ENUM('sell', 'buy', '')`,
    );
    await queryRunner.query(`ALTER TABLE "trades" ALTER COLUMN "trade_type" DROP DEFAULT`);
    await queryRunner.query(
      `ALTER TABLE "trades" ALTER COLUMN "trade_type" TYPE "public"."trades_trade_type_enum" USING "trade_type"::"text"::"public"."trades_trade_type_enum"`,
    );
    await queryRunner.query(`ALTER TABLE "trades" ALTER COLUMN "trade_type" SET DEFAULT 'buy'`);
    await queryRunner.query(`DROP TYPE "public"."trades_trade_type_enum_old"`);
    await queryRunner.query(
      `CREATE INDEX "IDX_2c21f7caf3ffad61ea326d7285" ON "trades" ("trade_id") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_8e53a7059b71dbf6c6e610f712" ON "trades" ("contract_address") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_ce72eb2d12d5ad37d25ec1d5f0" ON "trades" ("trade_date") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_6d9d848bf2244c52413610d6be" ON "trades" ("trade_id", "contract_address", "trade_date") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."IDX_6d9d848bf2244c52413610d6be"`);
    await queryRunner.query(`DROP INDEX "public"."IDX_ce72eb2d12d5ad37d25ec1d5f0"`);
    await queryRunner.query(`DROP INDEX "public"."IDX_8e53a7059b71dbf6c6e610f712"`);
    await queryRunner.query(`DROP INDEX "public"."IDX_2c21f7caf3ffad61ea326d7285"`);
    await queryRunner.query(
      `CREATE TYPE "public"."trades_trade_type_enum_old" AS ENUM('sell', 'buy')`,
    );
    await queryRunner.query(`ALTER TABLE "trades" ALTER COLUMN "trade_type" DROP DEFAULT`);
    await queryRunner.query(
      `ALTER TABLE "trades" ALTER COLUMN "trade_type" TYPE "public"."trades_trade_type_enum_old" USING "trade_type"::"text"::"public"."trades_trade_type_enum_old"`,
    );
    await queryRunner.query(`ALTER TABLE "trades" ALTER COLUMN "trade_type" SET DEFAULT 'buy'`);
    await queryRunner.query(`DROP TYPE "public"."trades_trade_type_enum"`);
    await queryRunner.query(
      `ALTER TYPE "public"."trades_trade_type_enum_old" RENAME TO "trades_trade_type_enum"`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."pools_status_enum_old" AS ENUM('live', 'upcoming', 'complete')`,
    );
    await queryRunner.query(`ALTER TABLE "pools" ALTER COLUMN "status" DROP DEFAULT`);
    await queryRunner.query(
      `ALTER TABLE "pools" ALTER COLUMN "status" TYPE "public"."pools_status_enum_old" USING "status"::"text"::"public"."pools_status_enum_old"`,
    );
    await queryRunner.query(`ALTER TABLE "pools" ALTER COLUMN "status" SET DEFAULT 'live'`);
    await queryRunner.query(`DROP TYPE "public"."pools_status_enum"`);
    await queryRunner.query(
      `ALTER TYPE "public"."pools_status_enum_old" RENAME TO "pools_status_enum"`,
    );
  }
}
