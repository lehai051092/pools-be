import { forwardRef, Module } from '@nestjs/common';
import { PoolsService } from './pools.service';
import { PoolsController } from './pools.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pool } from './entity/pool.entity';
import { Price } from '../prices/entity/price.entity';
import { PricesModule } from '../prices/prices.module';
import { TeamMember } from '../team_members/entity/team-members.entity';
import { TeamMembersModule } from '../team_members/team_members.module';
import { Ecosystem } from '../ecosystems/entity/ecosystem.entity';
import { EcosystemsModule } from '../ecosystems/ecosystems.module';
import { PoolDetails } from '../pool_details/entity/pool-details.entity';
import { PoolDetailsModule } from '../pool_details/pool_details.module';
import { Trade } from '../trades/entity/trade.entity';
import { TradesModule } from '../trades/trades.module';
import { Curator } from 'src/curators/entity/curator.entity';
import { CuratorsModule } from 'src/curators/curators.module';
import { InvestmentRoundsModule } from '../investment_rounds/investment_rounds.module';
import { TasksModule } from 'src/tasks/tasks.module';
import { PoolsGateway } from './pools.gateway';
import { Ethers } from '../ethers/entity/ethers.entity';
import { EthersModule } from '../ethers/ethers.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Pool,
      Price,
      TeamMember,
      Ecosystem,
      PoolDetails,
      Trade,
      Curator,
      Ethers,
    ]),
    TasksModule,
    forwardRef(() => PricesModule),
    forwardRef(() => TeamMembersModule),
    forwardRef(() => EcosystemsModule),
    forwardRef(() => PoolDetailsModule),
    forwardRef(() => TradesModule),
    forwardRef(() => CuratorsModule),
    forwardRef(() => InvestmentRoundsModule),
    forwardRef(() => EthersModule),
  ],
  exports: [PoolsService],
  controllers: [PoolsController],
  providers: [PoolsService, PoolsGateway],
})
export class PoolsModule {}
