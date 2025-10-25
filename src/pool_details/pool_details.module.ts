import { forwardRef, Module } from '@nestjs/common';
import { PoolDetailsService } from './pool_details.service';
import { PoolDetailsController } from './pool_details.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PoolDetails } from './entity/pool-details.entity';
import { Pool } from '../pools/entity/pool.entity';
import { PoolsModule } from '../pools/pools.module';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [TypeOrmModule.forFeature([PoolDetails, Pool]), forwardRef(() => PoolsModule)],
  exports: [PoolDetailsService],
  controllers: [PoolDetailsController],
  providers: [PoolDetailsService, ConfigService],
})
export class PoolDetailsModule {}
