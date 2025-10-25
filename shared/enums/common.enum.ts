export enum E_STATUS {
  LIVE = 'live',
  UPCOMING = 'upcoming',
  COMPLETED = 'completed',
}

export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

export enum TradeType {
  SELL = 'sell',
  BUY = 'buy',
  ALL = '',
}

export enum PoolCategory {
  DEFI = 'defi',
  GAMING = 'gaming',
  NFT = 'nft',
  INFRA = 'infra',
  WALLET = 'wallet',
  OTHER = 'other',
}

export enum PoolType {
  BUY_AND_SELL = 1,
  SELL_ONLY = 2,
}

export enum RequestProjectMarketing {
  X_POST = 1,
  DISCORD_POST = 2,
  X_SPACES = 3,
  WEBINAR = 4,
  TOKEN_INSIGHT = 5,
  DISCOUNTED_SERVICE = 6,
  KOL_INTRO = 7,
  PR = 8,
  BOUNTY_CAMPAIGN = 9,
  OTHER = 10,
}

export enum RequestProjectContactMethod {
  TELEGRAM = 'telegram',
  DISCORD = 'discord',
  EMAIL = 'email',
  OTHER = 'other',
}
