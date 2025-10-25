import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  OneToOne,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { IChain, ILiquidityInfo, IPoolKey, ISocialLink } from '../pool.interface';
import { Price } from '../../prices/entity/price.entity';
import { TeamMember } from '../../team_members/entity/team-members.entity';
import { Ecosystem } from '../../ecosystems/entity/ecosystem.entity';
import { PoolDetails } from '../../pool_details/entity/pool-details.entity';
import { Trade } from '../../trades/entity/trade.entity';
import { Curator } from '../../curators/entity/curator.entity';
import { E_STATUS, PoolCategory, PoolType } from '@shared/enums/common.enum';
import { InvestmentRound } from '../../investment_rounds/entity/investment_round.entity';

@Entity('pools')
export class Pool {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  project_name: string;

  @Column({ type: 'varchar' })
  ticker: string;

  @Column({ type: 'int' })
  participants: number;

  @Column({ type: 'varchar', nullable: true })
  funds_raised: string;

  @Column({ type: 'enum', enum: E_STATUS, default: E_STATUS.LIVE })
  status: E_STATUS;

  @Column('jsonb', { nullable: true })
  chain_token: IChain;

  @Column('jsonb', { nullable: true })
  chain_collateral: IChain;

  @Column({ type: 'bigint', nullable: true })
  start_date: string;

  @Column({ type: 'bigint', nullable: true })
  end_date: string;

  @Column('jsonb', { nullable: true })
  social_links: ISocialLink[];

  @Column({ type: 'boolean', nullable: true })
  token_vesting: boolean;

  @Column({ type: 'enum', enum: PoolType, default: PoolType.BUY_AND_SELL })
  lbp_type: PoolType;

  @Column({ type: 'varchar', unique: true })
  contract_address: string;

  @Column({ type: 'varchar', nullable: true })
  token_contract_address: string;

  @Column({ type: 'text', nullable: true })
  about: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;

  @OneToMany(() => Price, (price) => price.pool)
  prices: Price[];

  @OneToMany(() => TeamMember, (team_member) => team_member.pool)
  team_members: TeamMember[];

  @OneToMany(() => Ecosystem, (ecosystem) => ecosystem.pool)
  ecosystems: Ecosystem[];

  @OneToOne(() => PoolDetails, (poolDetails) => poolDetails.pool)
  details: PoolDetails;

  @OneToMany(() => Trade, (trade) => trade.pool)
  trades: Trade[];

  @ManyToOne(() => Curator, (curator) => curator.pools)
  @JoinColumn({ name: 'curator_id' })
  curator: Curator;

  @Column({ type: 'enum', enum: PoolCategory, default: PoolCategory.DEFI })
  category: PoolCategory;

  @Column({ type: 'boolean' })
  accept_term: boolean;

  @Column({ type: 'varchar' })
  logo_url: string;

  @OneToMany(() => InvestmentRound, (investment_round) => investment_round.pool)
  investment_rounds: InvestmentRound[];

  @Column({ type: 'int', nullable: true })
  target_network: number;

  @Column('jsonb', { nullable: true })
  pool_key: IPoolKey;

  @Column({ type: 'bigint', nullable: true })
  redeem_date: string;

  @Column({ type: 'boolean', default: false })
  is_paused: boolean;

  @Column({ type: 'boolean', default: true })
  can_be_paused: boolean;

  @Column('jsonb', { nullable: true })
  liquidity_info: ILiquidityInfo;
}
