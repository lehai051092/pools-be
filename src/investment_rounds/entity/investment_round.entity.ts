import {
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Pool } from '../../pools/entity/pool.entity';

@Entity('investment_rounds')
export class InvestmentRound {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  name: string;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty()
  tge: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty()
  vesting_length: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty()
  supply_sold: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty()
  raise_amount: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty()
  round_valuation: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;

  @ManyToOne(() => Pool, (pool) => pool.investment_rounds, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'pool_id' })
  pool: Pool;
}
