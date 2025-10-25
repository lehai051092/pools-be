import { forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { getCurrentDate } from '@shared/utils/common.util';
import { InjectRepository } from '@nestjs/typeorm';
import { Trade } from './entity/trade.entity';
import { In, Repository } from 'typeorm';
import { PoolsService } from '../pools/pools.service';
import { StoreTradeDto } from './dto/store-trade.dto';
import { UpdateTradeDto } from './dto/update-trade.dto';
import { IPaginationOptions, paginateRaw, Pagination } from 'nestjs-typeorm-paginate';
import { SortOrder, TradeType } from '@shared/enums/common.enum';
import { IPoolChartData } from '../pools/pool.interface';

@Injectable()
export class TradesService {
  constructor(
    @InjectRepository(Trade)
    private readonly tradeRepository: Repository<Trade>,
    @Inject(forwardRef(() => PoolsService))
    private readonly poolsService: PoolsService,
  ) {}

  async store(storeTradeDto: StoreTradeDto) {
    const trade = await this.tradeRepository.save(storeTradeDto);

    return {
      id: trade.id,
      created_at: trade.created_at,
    };
  }

  async findById(id: number) {
    const trade = await this.tradeRepository.findOneBy({ id });
    if (!trade) {
      throw new NotFoundException(`Trade with id ${id} not found`);
    }

    return trade;
  }

  async update(id: number, updateTradeDto: UpdateTradeDto) {
    const trade = await this.findById(id);
    await this.tradeRepository.update({ id }, { ...updateTradeDto });

    return {
      id: trade.id,
      updated_at: trade.updated_at,
    };
  }

  async remove(id: number) {
    await this.findById(id);
    await this.tradeRepository.delete({ id });

    return {
      id,
      deleted_at: getCurrentDate(),
    };
  }

  async findTradesInPool(
    contractAddress: string,
    options: IPaginationOptions,
    tradeType: TradeType | '',
    sort: SortOrder,
  ): Promise<Pagination<Trade>> {
    const queryBuilder = this.tradeRepository
      .createQueryBuilder('t')
      .select('t.*, p.chain_token, p.chain_collateral, p.ticker')
      .leftJoin('pools', 'p', 'p.contract_address = t.contract_address')
      .where('t.contract_address = :contractAddress', { contractAddress })
      .orderBy('t.created_at', sort.toUpperCase() === 'DESC' ? 'DESC' : 'ASC');

    if (tradeType) {
      queryBuilder.andWhere('trade_type = :tradeType', { tradeType });
    }

    return paginateRaw<Trade>(queryBuilder, options);
  }

  async findTradesForChart(contractAddress: string): Promise<IPoolChartData[]> {
    const queryBuilder = this.tradeRepository
      .createQueryBuilder('trade')
      .select(['contract_address', 'token_price', 'trade_date', 'created_at', 'updated_at'])
      .where('trade.contract_address = :contractAddress', { contractAddress })
      .orderBy('trade.trade_date', 'DESC');

    return await queryBuilder.getRawMany();
  }

  async insertCreatedData(data: any) {
    const tradesEntities = this.tradeRepository.create(data);
    await this.tradeRepository.insert(tradesEntities);
  }

  async getExistTradeId(swapsData: any) {
    return await this.tradeRepository.find({
      where: { trade_id: In(swapsData) },
      select: ['trade_id'],
    });
  }

  async getTotalParticipant() {
    return await this.tradeRepository
      .createQueryBuilder('trade')
      .select('COUNT(DISTINCT account)')
      .getRawOne();
  }

  async getStatisticInLast24Hr() {
    const startDate = new Date(new Date().getTime() - 24 * 60 * 60 * 1000).toISOString(); // 24 hours ago
    const endDate = new Date(new Date().getTime()).toISOString(); // current timestamp
    const totalBuyQuery = await this.getTotalTradeInDay(startDate, endDate, TradeType.BUY);
    const totalBuy = totalBuyQuery.sum ? Number(totalBuyQuery.sum) : 0;
    const totalSellQuery = await this.getTotalTradeInDay(startDate, endDate, TradeType.SELL);
    const totalSell = totalSellQuery.sum ? Number(totalSellQuery.sum) : 0;
    const newParticipants = await this.tradeRepository
      .createQueryBuilder('trades')
      .select('COUNT(DISTINCT account)')
      .where('created_at BETWEEN :startDate and :endDate', { startDate, endDate })
      .andWhere((q) => {
        const subQuery = q
          .subQuery()
          .select('DISTINCT account')
          .from('trades', 'trades')
          .where('created_at < :startDate', { startDate })
          .getQuery();
        return 'account NOT IN ' + subQuery;
      })
      .getRawOne();
    const totalFee = '0.00';

    return {
      last24hr: {
        totalRaised: Number(totalBuy - totalSell).toFixed(0),
        totalVolume: Number(totalBuy + totalSell).toFixed(0),
        totalFee,
        newParticipants: newParticipants.count,
      },
    };
  }

  async getTotalTradeInDay(startDate: string, endDate: string, type: TradeType) {
    return await this.tradeRepository
      .createQueryBuilder('trade')
      .select('SUM(trade.token_price::float)')
      .where('trade.trade_type = :type', { type })
      .andWhere('created_at BETWEEN :startDate and :endDate', { startDate, endDate })
      .getRawOne();
  }

  async getNetCollateral(contractAddress: string) {
    return await this.tradeRepository
      .createQueryBuilder('trade')
      .select(
        'SUM(CASE \n' +
          "WHEN trade.trade_type = 'buy' THEN CAST(NULLIF(trade.collateral_amount, '') AS NUMERIC)\n" +
          "WHEN trade.trade_type = 'sell' THEN -CAST(NULLIF(trade.collateral_amount, '') AS NUMERIC)\n" +
          'ELSE 0 \n' +
          'END) AS net_collateral\n',
      )
      .where('trade.contract_address = :contractAddress', { contractAddress })
      .getRawOne();
  }

  async checkTradesExist(
    trades: { trade_id: string; contract_address: string; trade_date: string }[],
  ) {
    // Create key pairs to check
    const tradeKeys = trades.map((t) => `${t.trade_id}-${t.contract_address}-${t.trade_date}`);

    // Query to find existing trades
    const existingTrades = await this.tradeRepository
      .createQueryBuilder('t')
      .where(`CONCAT(t.trade_id, '-', t.contract_address, '-', t.trade_date) IN (:...tradeKeys)`, {
        tradeKeys,
      })
      .getMany();

    // Create a Set to check existence more easily
    const existingSet = new Set(
      existingTrades.map(
        (trade) => `${trade.trade_id}-${trade.contract_address}-${trade.trade_date}`,
      ),
    );

    // Return a boolean array corresponding to each trade in the input list
    return trades.map((trade) =>
      existingSet.has(`${trade.trade_id}-${trade.contract_address}-${trade.trade_date}`),
    );
  }
}
