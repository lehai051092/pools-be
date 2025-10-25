import { forwardRef, Module } from '@nestjs/common';
import { PricesService } from './prices.service';
import { PricesController } from './prices.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Price } from './entity/price.entity';
import { Pool } from '../pools/entity/pool.entity';
import { PoolsModule } from '../pools/pools.module';

@Module({
  imports: [TypeOrmModule.forFeature([Price, Pool]), forwardRef(() => PoolsModule)],
  exports: [PricesService],
  controllers: [PricesController],
  providers: [PricesService],
})
export class PricesModule {}
