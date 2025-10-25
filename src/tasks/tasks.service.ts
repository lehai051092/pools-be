import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { EthersService } from '../ethers/ethers.service';
import apiService from '@shared/api/bc/axios.service';
import { TradeType } from '@shared/enums/common.enum';
import { TradesService } from '../trades/trades.service';
import { PoolsService } from '../pools/pools.service';
import { ConfigService } from '@nestjs/config';
import apiServiceEtherScan from '@shared/api/etherscan/axios.service';
import { QueryFailedError } from 'typeorm';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class TasksService {
  constructor(
    private readonly ethersService: EthersService,
    @Inject(forwardRef(() => TradesService))
    private readonly tradesService: TradesService,
    @Inject(forwardRef(() => PoolsService))
    private readonly poolsService: PoolsService,
    private readonly configService: ConfigService,
  ) {}

  @Cron(CronExpression.EVERY_5_SECONDS)
  async handleCrawlTradeData() {
    try {
      const pools = await this.poolsService.getLivePools();

      if (pools.length === 0) {
        return;
      }

      const eth = await this.ethersService.findByType('ETH');
      const ETHPrice = Number(eth.ethusd) || 0;

      // Collect all pool addresses to query subgraph in one go
      const poolAddresses = pools.map((pool) => `"${pool.contract_address.toLocaleLowerCase()}"`);
      // Fetch all trade data in a single call
      const { data: poolData } = await apiService.getTradeData(poolAddresses);

      if (poolData?.trades) {
        const batchSize = 500; // Adjust batch size if necessary
        const tradesToSavePromises = [];

        for (let i = 0; i < poolData.trades.length; i += batchSize) {
          const batchTrades = poolData.trades.slice(i, i + batchSize);
          const swapsData = batchTrades.map((trade: { id: string }) => trade.id);

          const existingTrades = await this.tradesService.getExistTradeId(swapsData);
          const existingTradeIds = new Set(existingTrades.map((trade) => trade.trade_id));

          const tradesToSave = batchTrades.filter(
            (trade: { amount0Delta: number; amount1Delta: number; id: string }) =>
              (trade.amount0Delta != 0 || trade.amount1Delta != 0) &&
              !existingTradeIds.has(trade.id),
          );

          if (tradesToSave.length > 0) {
            const ethAddress = this.configService.get<string>('ETH_ADDRESS').toLowerCase();
            const usdcAddress = this.configService.get<string>('USDC_ADDRESS').toLowerCase();

            const transformedData = tradesToSave
              .map((data) => {
                try {
                  const amount0HookFee = data.amount0Delta;
                  const amount1HookFee = data.amount1Delta;

                  let type = TradeType.BUY;
                  let token_amount = '';
                  let collateral_amount = '';
                  let token_price = 0;

                  const isToken0EthOrUsdc =
                    data.token0.id === ethAddress || data.token0.id === usdcAddress;
                  const isToken1EthOrUsdc =
                    data.token1.id === ethAddress || data.token1.id === usdcAddress;

                  if (isToken0EthOrUsdc || isToken1EthOrUsdc) {
                    const primaryTokenIs0 = isToken0EthOrUsdc;

                    const amountDelta = primaryTokenIs0 ? amount0HookFee : amount1HookFee;
                    const amountHookFee = primaryTokenIs0 ? amount1HookFee : amount0HookFee;
                    const collateralHookFee = primaryTokenIs0 ? amount0HookFee : amount1HookFee;

                    type = amountDelta > 0 ? TradeType.SELL : TradeType.BUY;

                    token_amount = amountHookFee.toString();
                    collateral_amount = collateralHookFee.toString();

                    token_price =
                      (primaryTokenIs0
                        ? parseFloat(data.pool.token0Price)
                        : parseFloat(data.pool.token1Price)) *
                      (data.token0.id === ethAddress || data.token1.id === ethAddress
                        ? ETHPrice
                        : 1);
                  }

                  return {
                    trade_id: data.id,
                    contract_address: data.pool.id,
                    account: data.origin,
                    token_amount: token_amount.replace('-', ''),
                    collateral_amount: collateral_amount.replace('-', ''),
                    trade_type: type,
                    trade_date: parseInt(data.timestamp) * 1000,
                    token_price: token_price,
                  };
                } catch (error) {
                  console.error('Error processing trade:', data.id, error);
                  return null;
                }
              })
              .filter((item) => item !== null);

            // Add to the list of Promises for later processing
            tradesToSavePromises.push(
              this.tradesService
                .checkTradesExist(
                  transformedData.map((trade) => ({
                    trade_id: trade.trade_id,
                    contract_address: trade.contract_address,
                    trade_date: trade.trade_date,
                  })),
                )
                .then((tradeExistsChecks) => {
                  const finalDataToSave = transformedData.filter(
                    (_, index) => !tradeExistsChecks[index],
                  );
                  if (finalDataToSave.length > 0) {
                    return this.tradesService.insertCreatedData(finalDataToSave);
                  }
                }),
            );
          }
        }

        // Process all batches of trades concurrently
        await Promise.all(tradesToSavePromises);
      }
    } catch (error) {
      console.error('An unexpected error occurred:', error);
    }
  }

  @Cron(CronExpression.EVERY_5_SECONDS)
  async handleCrawlEtherData() {
    try {
      const res = await apiServiceEtherScan.getEtherLastPrice();

      if (res.status === '1' && res.result) {
        const ethbtc = res.result.ethbtc;
        const ethusd = res.result.ethusd;
        const ethbtcTimestamp = res.result.ethbtc_timestamp;
        const ethusdTimestamp = res.result.ethusd_timestamp;
        const ether = await this.ethersService.findByType('ETH');
        if (!ether) {
          await this.ethersService.store({
            type: 'ETH',
            ethbtc,
            ethbtc_timestamp: ethbtcTimestamp,
            ethusd,
            ethusd_timestamp: ethusdTimestamp,
          });
        } else {
          await this.ethersService.updateByType('ETH', {
            ethbtc,
            ethbtc_timestamp: ethbtcTimestamp,
            ethusd,
            ethusd_timestamp: ethusdTimestamp,
          });
        }
      }
    } catch (error) {
      if (error instanceof QueryFailedError) {
        console.error('Database query failed:', error.message);
      } else {
        console.error('An unexpected error occurred:', error);
      }
    }
  }
}
