import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
  OneToOne,
} from 'typeorm';
import { Pool } from '../../pools/entity/pool.entity';

@Entity('pool_details')
export class PoolDetails {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text', nullable: true })
  curator_comments: string;

  @Column({ type: 'bigint', nullable: true })
  token_vesting_start: string;

  @Column({ type: 'bigint', nullable: true })
  token_vesting_end: string;

  @Column({ type: 'bigint', nullable: true })
  cliff_date: string;

  @Column({ type: 'bigint', nullable: true })
  cliff_end_date: string;

  @Column({ type: 'numeric', precision: 36, scale: 18, nullable: true })
  starting_balance: number;

  @Column({ type: 'numeric', precision: 36, scale: 18, nullable: true })
  current_balance: number;

  @Column({ type: 'numeric', precision: 36, scale: 18, nullable: true })
  token_release: number;

  @Column({ type: 'numeric', precision: 36, scale: 18, nullable: true })
  min_price: number;

  @Column({ type: 'numeric', precision: 36, scale: 18, nullable: true })
  max_price: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;

  @OneToOne(() => Pool, (pool) => pool.details, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'pool_id' })
  pool: Pool;
}
