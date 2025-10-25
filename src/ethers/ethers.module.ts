import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EthersService } from './ethers.service';
import { Ethers } from './entity/ethers.entity';
import { EthersController } from './ethers.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Ethers])],
  exports: [EthersService],
  controllers: [EthersController],
  providers: [EthersService],
})
export class EthersModule {}
