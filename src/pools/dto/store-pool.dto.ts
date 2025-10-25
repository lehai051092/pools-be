import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsPositive,
  IsString,
  ValidateIf,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PoolCategory, PoolType } from '@shared/enums/common.enum';
import { IEcosystem, ILiquidityInfo, IPoolKey, ISocialLink, ITeam } from '../pool.interface';
import { IInvestmentRound } from '../../investment_rounds/investment_rounds.interface';
import { Transform } from 'class-transformer';
import { IsBiggerThanOrEqual } from '@shared/validators/is-bigger-than-or-equal.decorator';

export class SocialLinkDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'website' })
  name: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'https://projectwebsite.com' })
  url: string;
}

export class PoolLinkDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: '0x42DaC1179AA48a4085c2dAb4864D87bA79D26FdC' })
  currency0: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: '0x8411390D8dDDa7af2436ef8775E3Ec303a732b40' })
  currency1: string;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ example: 0 })
  fee: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ example: 1 })
  tick_spacing: number;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: '0x2FEAA9270F33EA51412282687dB4737F7AA79080' })
  hooks: string;
}

export class LiquidityInfoDto {
  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ example: 0 })
  total_amount: bigint;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ example: 0 })
  start_time: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ example: 0 })
  end_time: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ example: 0 })
  redeem_time: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ example: 0 })
  min_tick: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ example: 0 })
  max_tick: number;

  @IsNotEmpty()
  @IsBoolean()
  @ApiProperty({ example: true })
  is_token0: boolean;

  @IsNotEmpty()
  @IsBoolean()
  @ApiProperty({ example: false })
  is_buy_only: boolean;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ example: 1 })
  tick_spacing: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ example: 0 })
  get_epoch: number;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 0 })
  decimals0: number;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 0 })
  decimals1: number;
}

export class CuratorDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'https://wwww.imageurl.com' })
  avatar: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'https://projectwebsite.com' })
  url: string;
}

export class ChainDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'chain name' })
  name: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'https://logo.url' })
  logo: string | null;
}

export class StorePoolDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  project_name: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'eth' })
  ticker: string;

  @IsNotEmpty()
  @IsObject()
  @ApiProperty({
    type: ChainDto,
    example: {
      name: 'chain name',
      logo: 'https://logo.url',
    },
  })
  chain_token: ChainDto;

  @IsNotEmpty()
  @IsObject()
  @ApiProperty({
    type: ChainDto,
    example: {
      name: 'chain collateral',
      logo: 'https://logo.url',
    },
  })
  chain_collateral: ChainDto;

  @IsOptional()
  @ApiProperty({ type: BigInt, example: '1722826832' })
  start_date?: string;

  @IsOptional()
  @ApiProperty({ type: BigInt, example: '1722826832' })
  end_date?: string;

  @ValidateIf((obj) => obj.curator_id !== null)
  @IsNumber()
  @IsPositive()
  @IsInt()
  @ApiProperty({
    type: Number,
    example: 1,
  })
  curator_id: number;

  @IsOptional()
  @IsArray()
  @ApiProperty({
    type: [SocialLinkDto],
    example: [
      { name: 'website', url: 'https://projectwebsite.com' },
      { name: 'twitter', url: 'https://twitter.com/project' },
    ],
  })
  social_links: ISocialLink[];

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(3)
  @ApiProperty({
    example: [
      {
        name: 'website',
        avatar: 'https://image.com',
        position: 'CEO',
        social_links: { name: 'telegram', url: 'url.com' },
      },
      {
        name: 'website',
        avatar: 'https://image.com',
        position: 'CEO',
        social_links: { name: 'telegram', url: 'url.com' },
      },
    ],
  })
  team_members: ITeam[];

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(3)
  @ApiProperty({
    example: [
      {
        name: 'website',
        website: 'https://projectwebsite.com',
        description: 'description',
        avatar: 'https://image.com',
      },
      {
        name: 'website',
        website: 'https://projectwebsite.com',
        description: 'description',
        avatar: 'https://image.com',
      },
    ],
  })
  ecosysyems: IEcosystem[];

  @IsEnum(PoolType)
  @ApiProperty({ enum: Object.values(PoolType), example: PoolType.BUY_AND_SELL })
  @Transform(({ value }) => Number(value))
  lbp_type: PoolType;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  contract_address: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  token_contract_address: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ type: String })
  about: string;

  @IsNotEmpty()
  @IsEnum(PoolCategory)
  @ApiProperty({ enum: Object.values(PoolCategory), example: PoolCategory.DEFI })
  category: PoolCategory;

  @IsBoolean()
  @ApiProperty({ type: Boolean })
  accept_term: boolean;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  logo_url: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ type: String })
  curator_comments: string;

  @IsNumber()
  @IsPositive()
  @ApiProperty({ type: Number, example: 100 })
  starting_balance: number;

  @IsNumber()
  @IsPositive()
  @ApiProperty({ type: Number, example: 100 })
  target_network: number;

  @IsNumber()
  @IsPositive()
  @ApiProperty({ type: Number, example: 100 })
  min_price: number;

  @IsBiggerThanOrEqual('min_price', {
    message: 'max_price must be bigger than or equal to min_price',
  })
  @IsNumber()
  @IsPositive()
  @ApiProperty({ type: Number, example: 100 })
  max_price: number;

  @IsOptional()
  @IsArray()
  @ApiProperty({
    type: Array,
    example: [
      {
        name: 'Round 1',
        tge: 5,
        vesting_length: 1000000000,
        supply_sold: 3,
        raise_amount: 1000,
        round_valuation: 20000,
      },
    ],
  })
  investment_rounds: IInvestmentRound[];

  @IsNotEmpty()
  @IsObject({ each: true })
  @ApiProperty({
    type: PoolLinkDto,
    example: {
      currency0: '0x42DaC1179AA48a4085c2dAb4864D87bA79D26FdC',
      currency1: '0x8411390D8dDDa7af2436ef8775E3Ec303a732b40',
      fee: 0,
      tick_spacing: 1,
      hooks: '0x2FEAA9270F33EA51412282687dB4737F7AA79080',
    },
  })
  pool_key: IPoolKey;

  @IsOptional()
  @ApiProperty({ type: BigInt, example: '1722826832' })
  redeem_date?: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ type: Boolean, example: true })
  is_paused: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({ type: Boolean, example: true })
  can_be_paused: boolean;

  @IsNotEmpty()
  @IsObject({ each: true })
  @ApiProperty({
    type: LiquidityInfoDto,
    example: {
      totalAmount: '0',
      startTime: 0,
      endTime: 0,
      redeemTime: 0,
      minTick: 0,
      maxTick: 0,
      isToken0: true,
      isBuyOnly: true,
      tickSpacing: 0,
      getEpoch: 0,
      decimals0: 0,
      decimals1: 0,
    },
  })
  liquidity_info: ILiquidityInfo;
}
