import { forwardRef, Module } from '@nestjs/common';
import { InvestmentRoundsService } from './investment_rounds.service';
import { InvestmentRoundsController } from './investment_rounds.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvestmentRound } from './entity/investment_round.entity';
import { Pool } from '../pools/entity/pool.entity';
import { PoolsModule } from '../pools/pools.module';

@Module({
  imports: [TypeOrmModule.forFeature([InvestmentRound, Pool]), forwardRef(() => PoolsModule)],
  exports: [InvestmentRoundsService],
  controllers: [InvestmentRoundsController],
  providers: [InvestmentRoundsService],
})
export class InvestmentRoundsModule {}
