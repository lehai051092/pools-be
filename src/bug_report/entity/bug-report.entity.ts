import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum BugReportBrowser {
  FIREFOX = 'firefox',
  EDGE = 'edge',
  CHROME = 'chrome',
  ARC = 'arc',
  OPERA = 'opera',
  OTHER = 'other',
  NOT_APPLICABLE = 'na',
}

export enum DEVICE_OS {
  WINDOWS = 'windows',
  MACOS = 'macos',
  IOS = 'ios',
  ANDROID = 'android',
  CHROMEBOOK = 'chromebook',
  LINUEX = 'linux',
  OTHER = 'other',
}

@Entity('bug_reports')
export class BugReports {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  discord: string;

  @Column({ type: 'varchar' })
  description: string;

  @Column({ type: 'enum', enum: BugReportBrowser, default: BugReportBrowser.CHROME })
  browser: BugReportBrowser;

  @Column({ type: 'enum', enum: DEVICE_OS, default: DEVICE_OS.WINDOWS })
  device_os: DEVICE_OS;

  @Column({ type: 'varchar' })
  email_address: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;
}
