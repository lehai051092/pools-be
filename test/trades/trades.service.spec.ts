import { Test, TestingModule } from '@nestjs/testing';
import { TradesService } from '../../src/trades/trades.service';
import { StoreTradeDto } from '../../src/trades/dto/store-trade.dto';
import { PoolsService } from '../../src/pools/pools.service';
import { Repository } from 'typeorm/repository/Repository';
import { Trade } from '../../src/trades/entity/trade.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { UpdateTradeDto } from '../../src/trades/dto/update-trade.dto';
import { getCurrentDate } from '@shared/utils/common.util';
import { paginateRaw } from 'nestjs-typeorm-paginate';
import { SortOrder, TradeType } from '@shared/enums/common.enum';

jest.mock('nestjs-typeorm-paginate', () => ({
  paginateRaw: jest.fn(),
}));

describe('TradeService', () => {
  let service: TradesService;
  let repository: Repository<Trade>;
  const date = new Date();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TradesService,
        {
          provide: PoolsService,
          useValue: {
            findById: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(Trade),
          useValue: {
            save: jest.fn(),
            findOneBy: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
            createQueryBuilder: jest.fn(),
            create: jest.fn(),
            insert: jest.fn(),
            find: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<TradesService>(TradesService);
    repository = module.get<Repository<Trade>>(getRepositoryToken(Trade));
  });

  it('store', async () => {
    const trade = new Trade();
    trade.id = 1;
    trade.created_at = date;

    jest.spyOn(repository, 'save').mockResolvedValue(trade);
    const storeDto = {
      transaction_hash: 'abc',
      amount_specified: '3',
      zero_for_one: true,
      hook_fee: 'test',
      total_bips: 'test',
    } as StoreTradeDto;
    const response = {
      id: 1,
      created_at: date,
    };
    const result = await service.store(storeDto);
    expect(result).toEqual(response);
  });

  it('findById successful', async () => {
    const trade = new Trade();
    trade.id = 1;
    trade.created_at = date;

    jest.spyOn(repository, 'findOneBy').mockResolvedValue(trade);
    const result = await service.findById(1);
    expect(result).toEqual(trade);
  });

  it('findById failed', async () => {
    const trade = new Trade();
    trade.id = 2;
    trade.created_at = date;

    jest.spyOn(repository, 'findOneBy').mockResolvedValue(null);
    const result = service.findById(1);
    await expect(result).rejects.toThrow(NotFoundException);
  });

  it('update', async () => {
    const trade = new Trade();
    trade.id = 1;
    trade.updated_at = date;

    jest.spyOn(repository, 'findOneBy').mockResolvedValue(trade);
    jest.spyOn(repository, 'update').mockResolvedValue(null);
    const updateTradeDto = {
      trade_type: 'buy',
      trade_amount: 1,
      trade_price: 1,
      trade_date: '',
      trade_name: 'name',
      account: 'account',
    } as UpdateTradeDto;
    const response = {
      id: 1,
      updated_at: date,
    };
    const result = await service.update(1, updateTradeDto);
    expect(result).toEqual(response);
  });

  it('remove', async () => {
    const trade = new Trade();
    trade.id = 1;
    trade.updated_at = date;

    jest.spyOn(repository, 'findOneBy').mockResolvedValue(trade);
    jest.spyOn(repository, 'delete').mockResolvedValue(null);
    const response = {
      id: 1,
      deleted_at: getCurrentDate(),
    };
    const result = await service.remove(1);
    response.deleted_at = result.deleted_at;
    expect(result).toEqual(response);
  });

  it('findTradesInPool', async () => {
    const queryBuilder = {
      select: jest.fn().mockReturnThis(),
      leftJoin: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      orderBy: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
    };
    (repository.createQueryBuilder as jest.Mock).mockReturnValue(queryBuilder);

    const options = { page: 1, limit: 10 }; // Mock options

    const paginatedResult = {
      data: [
        { id: 1, account: 'test1', trade_type: TradeType.BUY },
        { id: 2, account: 'test2', trade_type: TradeType.SELL },
      ],
      meta: {
        totalItems: 2,
        itemCount: 2,
        itemsPerPage: 10,
        totalPages: 1,
        currentPage: 1,
      },
    };

    (paginateRaw as jest.Mock).mockResolvedValue(paginatedResult);
    const result = await service.findTradesInPool(
      'contract_address',
      options,
      TradeType.BUY,
      SortOrder.DESC,
    );
    expect(result).toEqual(paginatedResult);
  });

  it('insertCreatedData', async () => {
    const trade = new Trade();
    trade.id = 1;
    trade.updated_at = date;

    const data = {
      trade_id: trade.id,
      contract_address: 'contract_address',
      account: 'account',
      token_amount: '10000',
      collateral_amount: '100',
      trade_type: TradeType.BUY,
      trade_date: date,
      token_price: '1000',
    };

    jest.spyOn(repository, 'create').mockReturnValue(trade);
    jest.spyOn(repository, 'insert').mockResolvedValue(undefined);
    const result = await service.insertCreatedData(data);
    expect(result).toEqual(undefined);
  });

  it('getExistTradeId', async () => {
    const trade = new Trade();
    trade.id = 1;
    trade.updated_at = date;

    const data = [1];

    jest.spyOn(repository, 'find').mockResolvedValue([trade]);
    const result = await service.getExistTradeId(data);
    expect(result).toEqual([trade]);
  });

  it('getTotalParticipant', async () => {
    const response = {
      count: 1,
    };
    const queryBuilder = {
      select: jest.fn().mockReturnThis(),
      getRawOne: jest.fn().mockResolvedValue(response),
    };

    (repository.createQueryBuilder as jest.Mock).mockReturnValue(queryBuilder);

    const result = await service.getTotalParticipant();
    expect(result).toEqual(response);
  });

  it('getStatisticInLast24Hr', async () => {
    const queryResponse = {
      count: 1,
    };
    const response = {
      last24hr: {
        totalRaised: Number(0).toFixed(0),
        totalVolume: Number(0).toFixed(0),
        totalFee: '0.00',
        newParticipants: 1,
      },
    };
    const queryBuilder = {
      select: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockImplementation(() => {
        return queryBuilder;
      }),
      getRawOne: jest.fn().mockResolvedValue(queryResponse),
    };

    (repository.createQueryBuilder as jest.Mock).mockReturnValue(queryBuilder);

    const result = await service.getStatisticInLast24Hr();
    expect(result).toEqual(response);
  });

  it('getTotalTradeInDay', async () => {
    const response = {
      sum: 1,
    };

    const queryBuilder = {
      select: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      getRawOne: jest.fn().mockResolvedValue(response),
    };
    (repository.createQueryBuilder as jest.Mock).mockReturnValue(queryBuilder);

    const result = await service.getTotalTradeInDay('2024-01-01', '2024-01-01', TradeType.BUY);
    expect(result).toEqual(response);
  });

  it('getFundRaised', async () => {
    const response = {
      net_collateral: 1,
    };

    const queryBuilder = {
      select: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      groupBy: jest.fn().mockReturnThis(),
      getRawOne: jest.fn().mockResolvedValue(response),
    };
    (repository.createQueryBuilder as jest.Mock).mockReturnValue(queryBuilder);

    const result = await service.getNetCollateral('contract_address');
    expect(result).toEqual(response);
  });
});
