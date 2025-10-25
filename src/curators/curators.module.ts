import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pool } from '../pools/entity/pool.entity';
import { Curator } from './entity/curator.entity';
import { CuratorsService } from './curators.service';
import { CuratorsController } from './curators.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Curator, Pool])],
  exports: [CuratorsService],
  controllers: [CuratorsController],
  providers: [CuratorsService],
})
export class CuratorsModule {}
