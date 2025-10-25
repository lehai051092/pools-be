import { Module, forwardRef } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Trade } from '../trades/entity/trade.entity';
import { Pool } from '../pools/entity/pool.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TradesModule } from 'src/trades/trades.module';
import { PoolsModule } from 'src/pools/pools.module';
import { EthersModule } from '../ethers/ethers.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Trade, Pool]),
    forwardRef(() => TradesModule),
    forwardRef(() => PoolsModule),
    forwardRef(() => ConfigModule),
    EthersModule,
  ],
  exports: [TasksService],
  providers: [TasksService, ConfigService],
})
export class TasksModule {}
