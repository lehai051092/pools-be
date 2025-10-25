import { Test, TestingModule } from '@nestjs/testing';
import { projectRequestMock } from '@shared/utils/mocks/project-request.mock';
import { TradesService } from '../../src/trades/trades.service';
import { StoreTradeDto } from '../../src/trades/dto/store-trade.dto';
import { TradesController } from '../../src/trades/trades.controller';

describe('TradeController', () => {
  let controller: TradesController;
  let service: TradesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TradesController],
      providers: [
        {
          provide: TradesService,
          useValue: {
            store: jest.fn().mockResolvedValue({
              message: 'Store new a trade',
              data: projectRequestMock.store,
            }),
          },
        },
      ],
    }).compile();

    controller = module.get<TradesController>(TradesController);
    service = module.get<TradesService>(TradesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('store', () => {
    it('should save trades successfully', async () => {
      const dto: StoreTradeDto = {
        transaction_hash: 'abc',
        amount_specified: '3',
        zero_for_one: true,
        hook_fee: '0xdab35042e63e93cc8556c9bae482e5415b5ac4b1',
        total_bips: '0xdab35042e63e93cc8556c9bae482e5415b5ac4b1',
      };

      const result = await controller.store(dto);

      expect(result).toEqual({
        message: 'Store new a trade',
        data: projectRequestMock.store,
      });
      expect(service.store).toHaveBeenCalledWith(dto);
    });

    it('should handle errors', async () => {
      const dto: StoreTradeDto = {
        transaction_hash: 'abc',
        amount_specified: '3',
        zero_for_one: true,
        hook_fee: '0xdab35042e63e93cc8556c9bae482e5415b5ac4b1',
        total_bips: '0xdab35042e63e93cc8556c9bae482e5415b5ac4b1',
      };

      jest.spyOn(service, 'store').mockRejectedValueOnce(new Error('Internal Server Error'));

      try {
        await controller.store(dto);
      } catch (error) {
        expect(error).toBeInstanceOf(Error);
        expect(error.message).toBe('Internal Server Error');
      }
    });
  });
});
