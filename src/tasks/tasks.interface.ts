export interface IToken {
  id: string;
  name: string;
  symbol: string;
  totalSupply?: number;
  decimals?: number;
}

export interface IPoolHour {
  id: string;
  createdAtTimestamp: string;
  token0: IToken;
  token1: IToken;
}

export interface IPoolHourData {
  id: string;
  token0Price: string;
  token1Price: string;
  periodStartUnix: string;
  pool: IPoolHour;
}
