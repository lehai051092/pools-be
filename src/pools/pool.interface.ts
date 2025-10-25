import { E_STATUS, TradeType } from '@shared/enums/common.enum';
import { IPaginationOptions } from 'nestjs-typeorm-paginate';

export interface IPoolFilters {
  status: E_STATUS | E_STATUS[];
}

export interface ISocialLink {
  name: string;
  url: string;
}

export interface ITeam {
  name: string;
  position: string;
  social_links: ISocialLink[];
  avatar: string;
}

export interface IEcosystem {
  name: string;
  description: string;
  website: string;
  avatar: string;
}

export interface ICurator {
  avatar: string;
  url: string;
}

export interface IChain {
  name: string;
  logo: string;
}

export interface IPoolKey {
  currency0: string;
  currency1: string;
  fee: number;
  tick_spacing: number;
  hooks: string;
}

export interface ILiquidityInfo {
  totalAmount: string;
  startTime: number;
  endTime: number;
  redeemTime: number;
  minTick: number;
  maxTick: number;
  isToken0: boolean;
  isBuyOnly: boolean;
  tickSpacing: number;
  getEpoch: number;
  decimals0: number;
  decimals1: number;
}

export interface ITokenPoolData {
  id: string;
  name: string;
  symbol: string;
  decimals: string;
  totalSupply: string;
}

export interface IPoolData {
  id: string;
  lockedToken: string;
  totalValueLockedToken0: string;
  totalValueLockedToken1: string;
  liquidity: string;
  volumeToken0: string;
  volumeToken1: string;
  token0Price: string;
  token1Price: string;
  token0: ITokenPoolData;
  token1: ITokenPoolData;
}

export interface IPoolChartData {
  contract_address: string;
  token_price: string;
  trade_date: string;
  created_at: string;
  updated_at: string;
}

export interface IChartDataPoint {
  period_start_unix: number;
  calculated_price: number;
}

export interface IRequestChartData {
  liquidity_info: ILiquidityInfo;
  pool_key: IPoolKey;
}

export interface IPoolsTrades {
  contract_address: string;
  funds_raised: string;
  net_collateral: number;
}

export interface IRequestTradeHistories {
  contract_address?: string;
  trade_type?: TradeType;
  pagination?: IPaginationOptions;
}

export interface IRequestPoolDetailData {
  contract_address: string;
  request_chart_data: IRequestChartData;
  request_trade_histories: IRequestTradeHistories;
}
