import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import { Pool } from '../../pools/entity/pool.entity';

@Entity('prices')
export class Price {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'numeric', precision: 20, scale: 10 })
  current_price: number;

  @Column({ type: 'numeric', precision: 20, scale: 2, nullable: true })
  market_cap: number;

  @Column({ type: 'numeric', precision: 20, scale: 2, nullable: true })
  liquidity: number;

  @Column({ type: 'numeric', precision: 20, scale: 2, nullable: true })
  pool_value: number;

  @Column({ type: 'numeric', precision: 20, scale: 2, nullable: true })
  fdv: number;

  @Column({ type: 'numeric', precision: 20, scale: 2, nullable: true })
  volume: number;

  @Column({ type: 'numeric', precision: 20, scale: 2, nullable: true })
  token_release: number;

  @Column({ type: 'numeric', precision: 20, scale: 2, nullable: true })
  token_available: number;

  @Column({ select: false })
  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @Column({ select: false })
  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;

  @ManyToOne(() => Pool, (project) => project.prices, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'pool_id' })
  pool: Pool;
}
