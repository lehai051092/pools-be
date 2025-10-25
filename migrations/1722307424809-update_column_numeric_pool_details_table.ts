import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateColumnNumericPoolDetailsTable1722307424809 implements MigrationInterface {
  name = 'UpdateColumnNumericPoolDetailsTable1722307424809';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "pool_details" ALTER COLUMN "starting_balance" TYPE numeric(36,18)`,
    );
    await queryRunner.query(
      `ALTER TABLE "pool_details" ALTER COLUMN "min_price" TYPE numeric(36,18)`,
    );
    await queryRunner.query(
      `ALTER TABLE "pool_details" ALTER COLUMN "max_price" TYPE numeric(36,18)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "pool_details" ALTER COLUMN "max_price" TYPE numeric(20,2)`,
    );
    await queryRunner.query(
      `ALTER TABLE "pool_details" ALTER COLUMN "min_price" TYPE numeric(20,2)`,
    );
    await queryRunner.query(
      `ALTER TABLE "pool_details" ALTER COLUMN "starting_balance" TYPE numeric(20,2)`,
    );
  }
}
