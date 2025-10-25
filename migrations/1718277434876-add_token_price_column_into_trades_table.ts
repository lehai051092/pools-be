import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddTokenPriceColumnIntoTradesTable1718277434876 implements MigrationInterface {
  name = 'AddTokenPriceColumnIntoTradesTable1718277434876';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "trades" ADD "token_price" character varying`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "token_price"`);
  }
}
