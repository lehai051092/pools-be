import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeNameColumnPoolIdToPoolId1717995484841 implements MigrationInterface {
  name = 'ChangeNameColumnPoolIdToPoolId1717995484841';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "prices" DROP CONSTRAINT "FK_6800b0529ef82b072a4a4ae0737"`,
    );
    await queryRunner.query(
      `ALTER TABLE "price_history" DROP CONSTRAINT "FK_589a70dedd0adbed325894aabed"`,
    );
    await queryRunner.query(
      `ALTER TABLE "team_members" DROP CONSTRAINT "FK_7163128b586d23333417cc803de"`,
    );
    await queryRunner.query(
      `ALTER TABLE "ecosystem" DROP CONSTRAINT "FK_ec1207266746e80a060f27e24e7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "pool_details" DROP CONSTRAINT "FK_1251eeb9aeac2920c4148f930fb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "trades" DROP CONSTRAINT "FK_d08e847c2caf655e17e66b68f10"`,
    );
    await queryRunner.query(`ALTER TABLE "prices" RENAME COLUMN "poolId" TO "pool_id"`);
    await queryRunner.query(`ALTER TABLE "price_history" RENAME COLUMN "poolId" TO "pool_id"`);
    await queryRunner.query(`ALTER TABLE "team_members" RENAME COLUMN "poolId" TO "pool_id"`);
    await queryRunner.query(`ALTER TABLE "ecosystem" RENAME COLUMN "poolId" TO "pool_id"`);
    await queryRunner.query(`ALTER TABLE "pool_details" RENAME COLUMN "poolId" TO "pool_id"`);
    await queryRunner.query(`ALTER TABLE "pools" RENAME COLUMN "curator" TO "curator_id"`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "poolId"`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "trade_name" character varying NOT NULL`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "account" character varying NOT NULL`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "pool_id" integer`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "curator_id"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "curator_id" integer`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "trade_type"`);
    await queryRunner.query(`CREATE TYPE "public"."trades_trade_type_enum" AS ENUM('sell', 'buy')`);
    await queryRunner.query(
      `ALTER TABLE "trades" ADD "trade_type" "public"."trades_trade_type_enum" NOT NULL DEFAULT 'buy'`,
    );
    await queryRunner.query(
      `ALTER TABLE "prices" ADD CONSTRAINT "FK_bb78d52cd6930ee03781d020167" FOREIGN KEY ("pool_id") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "price_history" ADD CONSTRAINT "FK_0ac3b53913d889353df16378027" FOREIGN KEY ("pool_id") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "team_members" ADD CONSTRAINT "FK_d51dbf708c87840e86af3884358" FOREIGN KEY ("pool_id") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "ecosystem" ADD CONSTRAINT "FK_710704081eed35312c9650ae4e8" FOREIGN KEY ("pool_id") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "pool_details" ADD CONSTRAINT "FK_6fa625995386732ae7b50444a0f" FOREIGN KEY ("pool_id") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "trades" ADD CONSTRAINT "FK_28b0a6f2bcc14091948c560b46f" FOREIGN KEY ("pool_id") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "trades" DROP CONSTRAINT "FK_28b0a6f2bcc14091948c560b46f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "pool_details" DROP CONSTRAINT "FK_6fa625995386732ae7b50444a0f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "ecosystem" DROP CONSTRAINT "FK_710704081eed35312c9650ae4e8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "team_members" DROP CONSTRAINT "FK_d51dbf708c87840e86af3884358"`,
    );
    await queryRunner.query(
      `ALTER TABLE "price_history" DROP CONSTRAINT "FK_0ac3b53913d889353df16378027"`,
    );
    await queryRunner.query(
      `ALTER TABLE "prices" DROP CONSTRAINT "FK_bb78d52cd6930ee03781d020167"`,
    );
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "trade_type"`);
    await queryRunner.query(`DROP TYPE "public"."trades_trade_type_enum"`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "trade_type" character varying(50) NOT NULL`);
    await queryRunner.query(`ALTER TABLE "pools" DROP COLUMN "curator_id"`);
    await queryRunner.query(`ALTER TABLE "pools" ADD "curator_id" jsonb`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "pool_id"`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "account"`);
    await queryRunner.query(`ALTER TABLE "trades" DROP COLUMN "trade_name"`);
    await queryRunner.query(`ALTER TABLE "trades" ADD "poolId" integer`);
    await queryRunner.query(`ALTER TABLE "pools" RENAME COLUMN "curator_id" TO "curator"`);
    await queryRunner.query(`ALTER TABLE "pool_details" RENAME COLUMN "pool_id" TO "poolId"`);
    await queryRunner.query(`ALTER TABLE "ecosystem" RENAME COLUMN "pool_id" TO "poolId"`);
    await queryRunner.query(`ALTER TABLE "team_members" RENAME COLUMN "pool_id" TO "poolId"`);
    await queryRunner.query(`ALTER TABLE "price_history" RENAME COLUMN "pool_id" TO "poolId"`);
    await queryRunner.query(`ALTER TABLE "prices" RENAME COLUMN "pool_id" TO "poolId"`);
    await queryRunner.query(
      `ALTER TABLE "trades" ADD CONSTRAINT "FK_d08e847c2caf655e17e66b68f10" FOREIGN KEY ("poolId") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "pool_details" ADD CONSTRAINT "FK_1251eeb9aeac2920c4148f930fb" FOREIGN KEY ("poolId") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "ecosystem" ADD CONSTRAINT "FK_ec1207266746e80a060f27e24e7" FOREIGN KEY ("poolId") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "team_members" ADD CONSTRAINT "FK_7163128b586d23333417cc803de" FOREIGN KEY ("poolId") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "price_history" ADD CONSTRAINT "FK_589a70dedd0adbed325894aabed" FOREIGN KEY ("poolId") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "prices" ADD CONSTRAINT "FK_6800b0529ef82b072a4a4ae0737" FOREIGN KEY ("poolId") REFERENCES "pools"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }
}
