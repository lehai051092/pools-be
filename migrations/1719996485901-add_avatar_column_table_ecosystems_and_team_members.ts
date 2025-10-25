import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddAvatarColumnTableEcosystemsAndTeamMembers1719996485901
  implements MigrationInterface
{
  name = 'AddAvatarColumnTableEcosystemsAndTeamMembers1719996485901';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "ecosystem" ADD "avatar" character varying(255)`);
    await queryRunner.query(`ALTER TABLE "team_members" ADD "avatar" character varying(255)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "team_members" DROP COLUMN "avatar"`);
    await queryRunner.query(`ALTER TABLE "ecosystem" DROP COLUMN "avatar"`);
  }
}
