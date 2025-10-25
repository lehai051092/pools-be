import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  Index,
} from 'typeorm';
import { Pool } from '../../pools/entity/pool.entity';
import { TradeType } from '@shared/enums/common.enum';

@Entity('trades')
@Index(['trade_id', 'contract_address', 'trade_date'])
export class Trade {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: true })
  @Index()
  trade_id: string;

  @Column({ type: 'varchar', nullable: true })
  transaction_hash: string;

  @Column({ type: 'varchar', nullable: true })
  amount_specified: string;

  @Column({ type: 'boolean', nullable: true })
  zero_for_one: boolean;

  @Column({ type: 'varchar', nullable: true })
  hook_fee: string;

  @Column({ type: 'varchar', nullable: true })
  total_bips: string;

  @Column({ type: 'varchar', nullable: true })
  token_amount: string;

  @Column({ type: 'varchar', nullable: true })
  collateral_amount: string;

  @Column({ type: 'varchar', nullable: true })
  @Index()
  contract_address: string;

  @Column({ type: 'varchar', nullable: true })
  token_price: string;

  @Column({ type: 'varchar', nullable: true })
  account: string;

  @Column({ type: 'enum', enum: TradeType, default: TradeType.BUY })
  trade_type: TradeType;

  @Column({ type: 'bigint', nullable: true })
  @Index()
  trade_date: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;

  @ManyToOne(() => Pool, (pool) => pool.trades, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'pool_id' })
  pool: Pool;
}
