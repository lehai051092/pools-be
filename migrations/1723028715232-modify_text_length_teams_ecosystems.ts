import { MigrationInterface, QueryRunner } from 'typeorm';

export class ModifyTextLengthTeamsEcosystems1723028715232 implements MigrationInterface {
  name = 'ModifyTextLengthTeamsEcosystems1723028715232';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "team_members" DROP COLUMN "avatar"`);
    await queryRunner.query(`ALTER TABLE "team_members" ADD "avatar" text`);
    await queryRunner.query(`ALTER TABLE "ecosystem" DROP COLUMN "website"`);
    await queryRunner.query(`ALTER TABLE "ecosystem" ADD "website" text`);
    await queryRunner.query(`ALTER TABLE "ecosystem" DROP COLUMN "avatar"`);
    await queryRunner.query(`ALTER TABLE "ecosystem" ADD "avatar" text`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "ecosystem" DROP COLUMN "avatar"`);
    await queryRunner.query(`ALTER TABLE "ecosystem" ADD "avatar" character varying(255)`);
    await queryRunner.query(`ALTER TABLE "ecosystem" DROP COLUMN "website"`);
    await queryRunner.query(`ALTER TABLE "ecosystem" ADD "website" character varying(255)`);
    await queryRunner.query(`ALTER TABLE "team_members" DROP COLUMN "avatar"`);
    await queryRunner.query(`ALTER TABLE "team_members" ADD "avatar" character varying(255)`);
  }
}
