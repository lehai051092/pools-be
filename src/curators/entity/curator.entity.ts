import { Pool } from '../../pools/entity/pool.entity';
import { ISocialLink } from 'src/pools/pool.interface';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';

@Entity('curators')
export class Curator {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar' })
  avatar: string;

  @Column({ type: 'varchar' })
  bio: string;

  @Column('jsonb', { nullable: true })
  social_links: ISocialLink[];

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;

  @OneToMany(() => Pool, (pool) => pool.curator)
  pools: Pool[];
}
