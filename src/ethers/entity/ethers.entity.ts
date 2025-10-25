import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('ethers')
export class Ethers {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: true })
  type: string;

  @Column({ type: 'varchar', length: 255 })
  ethbtc: string;

  @Column({ type: 'timestamp', nullable: true })
  ethbtc_timestamp: Date;

  @Column({ type: 'varchar', length: 255 })
  ethusd: string;

  @Column({ type: 'timestamp', nullable: true })
  ethusd_timestamp: Date;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;
}
