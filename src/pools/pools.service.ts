import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pool } from './entity/pool.entity';
import { StorePoolDto } from './dto/store-pool.dto';
import { IPaginationOptions, paginateRaw } from 'nestjs-typeorm-paginate';
import { PricesService } from '../prices/prices.service';
import {
  IChartDataPoint,
  ILiquidityInfo,
  IPoolChartData,
  IPoolFilters,
  IPoolKey,
  ITokenPoolData,
} from './pool.interface';
import { TeamMembersService } from '../team_members/team_members.service';
import { EcosystemsService } from '../ecosystems/ecosystems.service';
import { PoolDetailsService } from '../pool_details/pool_details.service';
import { TradesService } from '../trades/trades.service';
import { E_STATUS, SortOrder, TradeType } from '@shared/enums/common.enum';
import { CuratorsService } from '../curators/curators.service';
import lodash, { isArray } from 'lodash';
import { InvestmentRoundsService } from '../investment_rounds/investment_rounds.service';
import { TasksService } from '../tasks/tasks.service';
import { ConfigService } from '@nestjs/config';
import { EthersService } from '../ethers/ethers.service';
import Decimal from 'decimal.js';
import apiService from '@shared/api/bc/axios.service';
import { formatEther } from 'viem';

@Injectable()
export class PoolsService {
  constructor(
    @InjectRepository(Pool)
    private readonly poolRepository: Repository<Pool>,
    @Inject(forwardRef(() => PricesService))
    private readonly pricesService: PricesService,
    @Inject(forwardRef(() => TeamMembersService))
    private readonly teamMembersService: TeamMembersService,
    @Inject(forwardRef(() => EcosystemsService))
    private readonly ecosystemsService: EcosystemsService,
    @Inject(forwardRef(() => PoolDetailsService))
    private readonly poolDetailsService: PoolDetailsService,
    @Inject(forwardRef(() => TradesService))
    private readonly tradesService: TradesService,
    @Inject(forwardRef(() => CuratorsService))
    private readonly curatorService: CuratorsService,
    @Inject(forwardRef(() => InvestmentRoundsService))
    private readonly investmentRoundsService: InvestmentRoundsService,
    @Inject(forwardRef(() => TasksService))
    private readonly tasksService: TasksService,
    @Inject(forwardRef(() => EthersService))
    private readonly ethersService: EthersService,
    private readonly configService: ConfigService,
  ) {}

  async store(storePoolDto: StorePoolDto) {
    try {
      const poolDetailData = lodash.pick(storePoolDto, [
        'curator_comments',
        'starting_balance',
        'min_price',
        'max_price',
      ]);

      const ecosystemData = lodash.pick(storePoolDto, ['ecosysyems']);

      const teamMemberData = lodash.pick(storePoolDto, ['team_members']);

      const poolData = lodash.omit(storePoolDto, [
        'curator_comments',
        'starting_balance',
        'min_price',
        'max_price',
        'ecosysyems',
        'team_members',
      ]);

      const curator = poolData?.curator_id
        ? await this.curatorService.findById(poolData.curator_id)
        : null;

      const newPool = {
        ...poolData,
        participants: 0,
        token_vesting: false,
        status: E_STATUS.UPCOMING,
        curator,
      };
      const pool = await this.poolRepository.save(newPool);

      // Create pool details
      await this.poolDetailsService.store({
        ...poolDetailData,
        pool_id: pool.id,
      });

      await this.ecosystemsService.store({
        ...ecosystemData,
        pool_id: pool.id,
      });

      await this.teamMembersService.store({
        ...teamMemberData,
        pool_id: pool.id,
      });

      // Create base price after create pool
      await this.pricesService.store({
        pool_id: pool.id,
        current_price: 0,
        market_cap: 0,
        liquidity: 0,
        pool_value: 0,
        fdv: 0,
        volume: 0,
        token_avalable: 0,
        token_release: 0,
      });

      // Create investment rounds after create pool
      if (storePoolDto?.investment_rounds) {
        await this.investmentRoundsService.createInvestmentRounds(
          pool.id,
          storePoolDto.investment_rounds,
        );
      }

      return {
        id: pool.id,
        contract_address: pool.contract_address,
        token_contract_address: pool.token_contract_address,
        created_at: pool.created_at,
      };
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  async updateFundRaised(contract_address: string, funds_raised: string) {
    const pool = await this.poolRepository.findOneBy({ contract_address });
    if (!pool) {
      throw new NotFoundException(`Pool with contract_address ${contract_address} not found`);
    }

    try {
      await this.poolRepository.update({ contract_address }, { funds_raised });

      return {
        contract_address: pool.contract_address,
        updated_at: pool.updated_at,
      };
    } catch (error) {
      throw error; // or handle the error as needed
    }
  }

  async findWithFilters(filters: IPoolFilters, options: IPaginationOptions) {
    const columns = [
      'pool.id',
      'project_name',
      'ticker',
      'start_date',
      'end_date',
      'chain_token',
      'chain_collateral',
      'curator.name',
      'curator.avatar',
      'curator.social_links',
      'pool.contract_address as contract_address',
      'pool.funds_raised as funds_raised',
    ];

    const queryBuilder = this.poolRepository
      .createQueryBuilder('pool')
      .select(columns)
      .leftJoin('pool.curator', 'curator');

    queryBuilder
      .leftJoin('trades', 't', 'pool.contract_address = t.contract_address')
      .addSelect('COUNT(DISTINCT t.account)', 'participants')
      .addSelect(
        `CASE
      WHEN NOW() < to_timestamp(pool.start_date / 1000) THEN 'upcoming'
      WHEN NOW() BETWEEN to_timestamp(pool.start_date / 1000) AND to_timestamp(pool.end_date / 1000) THEN 'live'
      WHEN NOW() > to_timestamp(pool.end_date / 1000) THEN 'completed'
    END AS status`,
      )
      .groupBy('pool.id')
      .addGroupBy('curator.id');

    if (filters.status) {
      if (Array.isArray(filters.status)) {
        queryBuilder.andWhere(
          `CASE
        WHEN NOW() < to_timestamp(pool.start_date / 1000) THEN 'upcoming'
        WHEN NOW() BETWEEN to_timestamp(pool.start_date / 1000) AND to_timestamp(pool.end_date / 1000) THEN 'live'
        WHEN NOW() > to_timestamp(pool.end_date / 1000) THEN 'completed'
      END IN (:...status)`,
          { status: filters.status },
        );
      } else {
        queryBuilder.andWhere(
          `CASE
        WHEN NOW() < to_timestamp(pool.start_date / 1000) THEN 'upcoming'
        WHEN NOW() BETWEEN to_timestamp(pool.start_date / 1000) AND to_timestamp(pool.end_date / 1000) THEN 'live'
        WHEN NOW() > to_timestamp(pool.end_date / 1000) THEN 'completed'
      END = :status`,
          { status: filters.status },
        );
      }
    }

    queryBuilder.orderBy(
      `CASE
      WHEN NOW() BETWEEN to_timestamp(pool.start_date / 1000) AND to_timestamp(pool.end_date / 1000) THEN 1
      WHEN NOW() < to_timestamp(pool.start_date / 1000) THEN 2
      WHEN NOW() > to_timestamp(pool.end_date / 1000) THEN 3
    END`,
    );

    if (
      isArray(filters.status) &&
      filters.status.includes(E_STATUS.LIVE) &&
      filters.status.includes(E_STATUS.UPCOMING)
    ) {
      queryBuilder.addOrderBy(
        `CASE
      WHEN NOW() < to_timestamp(pool.start_date / 1000) THEN to_timestamp(pool.start_date / 1000)
      ELSE to_timestamp(pool.end_date / 1000)
    END`,
        'ASC',
      );
    } else {
      if (filters.status.includes(E_STATUS.LIVE)) {
        queryBuilder.addOrderBy('to_timestamp(pool.end_date / 1000)', 'ASC');
      }

      if (filters.status.includes(E_STATUS.UPCOMING)) {
        queryBuilder.addOrderBy('to_timestamp(pool.start_date / 1000)', 'ASC');
      }

      if (filters.status.includes(E_STATUS.COMPLETED)) {
        queryBuilder.addOrderBy('to_timestamp(pool.start_date / 1000)', 'DESC');
      }
    }

    return await paginateRaw<Pool>(queryBuilder, options);
  }

  async findById(id: number) {
    const pool = await this.poolRepository.findOneBy({ id });
    if (!pool) {
      throw new NotFoundException(`Pool with id ${id} not found`);
    }

    return pool;
  }

  async findPoolInformation(contractAddress: string) {
    try {
      const pool = await this.poolRepository.findOne({
        where: { contract_address: contractAddress },
        relations: ['prices', 'team_members', 'ecosystems', 'curator', 'details'],
      });

      if (!pool) {
        throw new NotFoundException(`Pool with contract address ${contractAddress} not found`);
      }

      return pool;
    } catch (error) {
      throw error; // or handle the error as needed
    }
  }

  async findPoolWithDataDetailsByContractAddress(contract_address: string) {
    return await this.poolRepository.findOne({
      where: { contract_address },
      relations: ['details', 'curator'],
    });
  }

  async findTradesInPool(
    contractAddress: string,
    options: IPaginationOptions,
    tradeType: TradeType | '',
    sort: SortOrder,
  ) {
    return await this.tradesService.findTradesInPool(contractAddress, options, tradeType, sort);
  }

  findTradesForChart(contractAddress: string): Promise<IPoolChartData[]> {
    return this.tradesService.findTradesForChart(contractAddress);
  }

  async getPoolStatistics(contractAddress: string) {
    const pool = await this.findPoolWithDataDetailsByContractAddress(contractAddress);
    const { data: poolSubgraphData } = await apiService.getPoolData(contractAddress);

    if (!pool || !poolSubgraphData || !pool.liquidity_info || !pool.pool_key) {
      return null;
    }

    const {
      liquidity_info,
      pool_key,
      details: { starting_balance: tokenAvailable },
    } = pool;

    const { pool: subgraphData } = poolSubgraphData;
    const ethPrice = parseFloat((await this.ethersService.findByType('ETH')).ethusd) || 0;
    const usdcPrice = 1;
    const currentTimestamp = Date.now();
    const ethAddress = this.configService.get<string>('ETH_ADDRESS').toLowerCase();
    const usdcAddress = this.configService.get<string>('USDC_ADDRESS').toLowerCase();

    let liquidity = BigInt(0);
    let fund_raised = 0;
    const { net_collateral } = await this.tradesService.getNetCollateral(contractAddress);

    const chartData = (await this.getChartData(
      contractAddress,
      liquidity_info,
      pool_key,
    )) as IChartDataPoint[];
    const price = this.getCurrentPrice(chartData, currentTimestamp);

    let volume = 0;
    let FDV = 0;
    let market_cap = 0;
    const token_released = +subgraphData?.lockedToken || 0;

    const calculateStats = (
      token: ITokenPoolData,
      otherToken: ITokenPoolData,
      volumeToken: number,
    ) => {
      const tokenPrice = token.id === ethAddress ? ethPrice : usdcPrice;
      const currentAmountLBPToken = (tokenAvailable - token_released) * price;
      const currentAmountCollateral = net_collateral * tokenPrice;

      liquidity = BigInt(Math.round((currentAmountLBPToken + currentAmountCollateral) * 10 ** 18));
      fund_raised = +net_collateral * tokenPrice;
      volume = volumeToken * tokenPrice;
      FDV = (+otherToken.totalSupply / Math.pow(10, +otherToken.decimals)) * price;
      market_cap = tokenAvailable * price;
    };

    if ([ethAddress, usdcAddress].includes(subgraphData?.token0.id.toLowerCase())) {
      calculateStats(subgraphData?.token0, subgraphData?.token1, +subgraphData?.volumeToken0);
    } else if ([ethAddress, usdcAddress].includes(subgraphData?.token1.id.toLowerCase())) {
      calculateStats(subgraphData?.token1, subgraphData?.token0, +subgraphData?.volumeToken1);
    }

    await this.updateFundRaised(contractAddress, fund_raised.toString());

    return {
      price,
      volume,
      liquidity: formatEther(liquidity),
      fund_raised,
      market_cap,
      FDV,
      token_released,
      token_available: tokenAvailable,
      total_value_locked_token: net_collateral || 0,
    };
  }

  async updatePauseStatusByContractAddress(contract_address: string, is_paused: boolean) {
    const pool = await this.poolRepository.findOneBy({ contract_address });
    if (!pool) {
      throw new NotFoundException(`Pool with contract_address ${contract_address} not found`);
    }

    try {
      await this.poolRepository.update({ contract_address }, { is_paused });

      return {
        contract_address: pool.contract_address,
        updated_at: pool.updated_at,
      };
    } catch (error) {
      throw error; // or handle the error as needed
    }
  }

  async getToLivePools(pagination: IPaginationOptions) {
    const poolFilters: IPoolFilters = {
      status: [E_STATUS.LIVE, E_STATUS.UPCOMING],
    };

    return await this.findWithFilters(poolFilters, pagination);
  }

  async getCompletePools(pagination: IPaginationOptions) {
    const poolFilters: IPoolFilters = {
      status: E_STATUS.COMPLETED,
    };

    return await this.findWithFilters(poolFilters, pagination);
  }

  async getTargetMinTick(liquidityInfo: ILiquidityInfo, timestamp: number) {
    const { startTime, endTime, maxTick, minTick, isToken0, tickSpacing } = liquidityInfo;

    const timeElapsed = timestamp - startTime;
    const timeTotal = endTime - startTime;

    if (timeTotal <= 0) {
      throw new Error('Invalid time range: endTime must be greater than startTime.');
    }

    // Calculate the target tick
    const tickRange = maxTick - minTick;
    const numerator = timeElapsed * tickRange;

    const targetMinTick = isToken0
      ? maxTick - numerator / timeTotal
      : minTick + numerator / timeTotal;

    // Round the tick to the nearest tick spacing
    return Math.floor(targetMinTick / tickSpacing) * tickSpacing;
  }

  async getPriceAtTick(tick: number, decimals0: number = 18, decimals1: number = 18) {
    return new Decimal(1.0001).pow(tick).div(new Decimal(10).pow(decimals1 - decimals0));
  }

  async getTokenPrice(
    isToken0: boolean,
    token0Address: string,
    token1Address: string,
    ethPrice: number,
    usdcPrice: number = 1,
  ) {
    const ethAddress = this.configService.get<string>('ETH_ADDRESS').toLowerCase();
    const usdcAddress = this.configService.get<string>('USDC_ADDRESS').toLowerCase();

    if (isToken0) {
      if (token1Address === ethAddress) {
        return ethPrice;
      }
      if (token1Address === usdcAddress) {
        return usdcPrice;
      }
    } else {
      if (token0Address === ethAddress) {
        return ethPrice;
      }
      if (token0Address === usdcAddress) {
        return usdcPrice;
      }
    }

    return undefined;
  }

  async calculatePriceFuture(
    liquidityInfo: ILiquidityInfo,
    poolKey: IPoolKey,
    ethPrice: number,
  ): Promise<IChartDataPoint[] | null> {
    if (!liquidityInfo || !liquidityInfo.startTime || !liquidityInfo.endTime) {
      return null;
    }

    const { decimals0, decimals1, startTime, endTime, isToken0 } = liquidityInfo;
    const epochTime = 3600; // 3600s
    const futureData: IChartDataPoint[] = [];

    const tokenPrice =
      (await this.getTokenPrice(isToken0, poolKey.currency0, poolKey.currency1, ethPrice)) || 1;

    const timesSync = Math.floor((endTime - startTime) / epochTime);

    for (let i = 0; i <= timesSync; i += 1) {
      const nextTimestamp = startTime + i * epochTime;

      const targetTick = await this.getTargetMinTick(liquidityInfo, nextTimestamp);
      const newPrice = await this.getPriceAtTick(targetTick, decimals0, decimals1);
      const calculatedPrice = isToken0
        ? newPrice.toNumber() * tokenPrice
        : (1 / newPrice.toNumber()) * tokenPrice;

      futureData.push({
        period_start_unix: nextTimestamp,
        calculated_price: calculatedPrice,
      });
    }

    return futureData;
  }

  async getActualData(poolChartData: IPoolChartData[]) {
    return poolChartData.map((item) => {
      const periodStartUnix = Math.floor(new Date(+item.trade_date).getTime() / 1000);
      const calculatedPrice = parseFloat(item.token_price) || 0;
      return {
        period_start_unix: periodStartUnix,
        calculated_price: calculatedPrice,
      };
    });
  }

  async getChartData(
    contractAddress: string,
    liquidity_info: ILiquidityInfo,
    pool_key: IPoolKey,
  ): Promise<IChartDataPoint[]> {
    const eth = await this.ethersService.findByType('ETH');
    const ethPrice = parseFloat(eth.ethusd) ?? 0;
    const futurePrices = await this.calculatePriceFuture(liquidity_info, pool_key, ethPrice);
    const poolChartData = await this.findTradesForChart(contractAddress);

    if (!futurePrices) {
      return [];
    }

    let mergedData = (await this.getActualData(poolChartData)) as unknown as IChartDataPoint[];

    if (mergedData.length === 0) {
      mergedData = futurePrices;
    } else {
      futurePrices.forEach((futurePrice) => {
        const existingIndex = mergedData.findIndex(
          (actualData) => actualData.period_start_unix === futurePrice.period_start_unix,
        );

        if (existingIndex !== -1) {
          mergedData[existingIndex] = {
            ...futurePrice,
            calculated_price: mergedData[existingIndex].calculated_price,
          };
        } else {
          mergedData.push(futurePrice);
        }
      });

      mergedData.sort((a, b) => +a.period_start_unix - +b.period_start_unix);
    }

    return [
      ...mergedData,
      {
        period_start_unix: liquidity_info?.endTime,
        calculated_price: mergedData[mergedData.length - 1]?.calculated_price * 0.995,
      },
    ];
  }

  getCurrentPrice(chartData: IChartDataPoint[], currentTimestamp: number) {
    let price = 0;

    if (chartData.length === 0) {
      return price;
    }

    chartData.sort((a, b) => a.period_start_unix - b.period_start_unix);

    if (chartData[0].period_start_unix * 1000 > currentTimestamp) {
      return chartData[0].calculated_price;
    }

    for (let i = 0; i < chartData.length; i++) {
      const dataPoint = chartData[i];
      const period_start_unix = dataPoint.period_start_unix * 1000;

      if (period_start_unix === currentTimestamp) {
        return dataPoint.calculated_price;
      }

      if (period_start_unix < currentTimestamp) {
        price = dataPoint.calculated_price;
      }
    }

    return price;
  }

  async getTargetLiquidity(liquidityInfo: ILiquidityInfo, timestamp: number, epochSize = 3600) {
    if (timestamp <= liquidityInfo.startTime && timestamp + epochSize > liquidityInfo.startTime) {
      timestamp += epochSize;
    }

    const timeElapsed = timestamp - liquidityInfo.startTime;
    const timeTotal = liquidityInfo.endTime - liquidityInfo.startTime;

    return (
      (BigInt(timeElapsed) * BigInt(liquidityInfo.totalAmount.slice(0, -1))) / BigInt(timeTotal)
    );
  }

  async getLivePools() {
    const queryBuilder = this.poolRepository
      .createQueryBuilder('pool')
      .select(['pool.contract_address'])
      .where(
        "NOW() BETWEEN to_timestamp(pool.start_date / 1000) AND (to_timestamp(pool.end_date / 1000) + INTERVAL '1 hour')",
      );

    return await queryBuilder.getMany();
  }
}
