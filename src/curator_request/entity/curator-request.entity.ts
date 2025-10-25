import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum CuratorType {
  CURATOR = 1,
  SERVICE_PROVIDER = 2,
}

export enum CuratorSocialType {
  TELEGRAM = 'telegram',
  OTHER = 'other',
  X = 'x',
}

export interface CuratorSocialLink {
  name: CuratorSocialType;
  url: string;
}

@Entity('curator_requests')
export class CuratorRequests {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar' })
  organization: string;

  @Column({ type: 'enum', enum: CuratorType, default: CuratorType.CURATOR })
  type: CuratorType;

  @Column('jsonb')
  social_links: CuratorSocialLink[];

  @Column({ type: 'varchar' })
  services: string;

  @Column({ type: 'varchar' })
  refer_user: string;

  @Column({ type: 'varchar' })
  interested_by: string;

  @Column({ type: 'varchar' })
  contribution: string;

  @Column({ type: 'varchar' })
  experience: string;

  @Column({ type: 'varchar' })
  description: string;

  @Column({ type: 'varchar' })
  wallet_address: string;

  @Column({ type: 'boolean' })
  accept_term: boolean;

  @Column({ type: 'varchar' })
  email_address: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;
}
