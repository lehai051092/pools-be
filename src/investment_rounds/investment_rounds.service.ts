import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InvestmentRound } from './entity/investment_round.entity';
import { Repository } from 'typeorm';
import { PoolsService } from '../pools/pools.service';
import { StoreInvestmentRoundsDto } from './dto/store-investment-rounds.dto';
import { IInvestmentRound } from './investment_rounds.interface';

@Injectable()
export class InvestmentRoundsService {
  constructor(
    @InjectRepository(InvestmentRound)
    private readonly investmentRoundRepository: Repository<InvestmentRound>,
    @Inject(forwardRef(() => PoolsService))
    private readonly poolsService: PoolsService,
  ) {}

  async store(storeInvestmentRoundDto: StoreInvestmentRoundsDto) {
    // check pool exist
    const pool = await this.poolsService.findById(storeInvestmentRoundDto.pool_id);
    const investmentRound = await this.investmentRoundRepository.save({
      ...storeInvestmentRoundDto,
      pool,
    });

    return {
      id: investmentRound.id,
      created_at: investmentRound.created_at,
    };
  }

  async createInvestmentRounds(pool_id: number, investmentRounds: IInvestmentRound[]) {
    investmentRounds.map((round) => {
      this.store({ ...round, pool_id });
    });
  }
}
