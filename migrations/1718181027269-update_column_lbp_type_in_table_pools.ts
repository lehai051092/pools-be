import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateColumnLbpTypeInTablePools1718181027269 implements MigrationInterface {
  name = 'UpdateColumnLbpTypeInTablePools1718181027269';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "lbp_type"`);
    await queryRunner.query(`CREATE TYPE "public"."pools_lbp_type_enum" AS ENUM('1', '2')`);
    await queryRunner.query(
      `ALTER TABLE "pools" ADD "lbp_type" "public"."pools_lbp_type_enum" NOT NULL DEFAULT '1'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "lbp_type"`);
    await queryRunner.query(`DROP TYPE "public"."pools_lbp_type_enum"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "lbp_type" character varying`);
  }
}
