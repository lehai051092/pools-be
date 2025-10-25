import { RequestProjectContactMethod, RequestProjectMarketing } from '@shared/enums/common.enum';
import { ISocialLink } from 'src/pools/pool.interface';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

interface ContactMethods {
  name: RequestProjectContactMethod;
  value: string;
}

@Entity('project_requests')
export class ProjectRequests {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  project_name: string;

  @Column('jsonb')
  social_links: ISocialLink[];

  @Column({ type: 'bigint', nullable: true })
  target_date: string;

  @Column({ type: 'varchar' })
  target_raise: string;

  @Column({ type: 'varchar' })
  pitch_deck: string;

  @Column({ type: 'varchar' })
  product_doc: string;

  @Column({ type: 'varchar' })
  available_percent: string;

  @Column({ type: 'varchar' })
  support_doc: string;

  @Column({ type: 'enum', enum: RequestProjectMarketing, default: RequestProjectMarketing.X_POST })
  marketing_type: RequestProjectMarketing;

  @Column('jsonb')
  contacts: ContactMethods[];

  @Column({ type: 'varchar' })
  email_address: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;
}
