import { IsNotEmpty, IsObject, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ILiquidityInfo, IPoolKey } from '../pool.interface';
import { LiquidityInfoDto, PoolLinkDto } from './store-pool.dto';

export class ChartPoolDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    type: String,
    example: '0xf6b0f62090b056f5d95712b06412f33c7708c831d81c02af84368aa4cb372cc2',
  })
  contract_address: string;

  @IsNotEmpty()
  @IsObject({ each: true })
  @ApiProperty({
    type: LiquidityInfoDto,
    example: {
      totalAmount: '0',
      startTime: 0,
      endTime: 0,
      redeemTime: 0,
      minTick: 0,
      maxTick: 0,
      isToken0: true,
      isBuyOnly: true,
      tickSpacing: 0,
      getEpoch: 0,
      decimals0: 0,
      decimals1: 0,
    },
  })
  liquidity_info: ILiquidityInfo;

  @IsNotEmpty()
  @IsObject({ each: true })
  @ApiProperty({
    type: PoolLinkDto,
    example: {
      currency0: '0x42DaC1179AA48a4085c2dAb4864D87bA79D26FdC',
      currency1: '0x8411390D8dDDa7af2436ef8775E3Ec303a732b40',
      fee: 0,
      tick_spacing: 1,
      hooks: '0x2FEAA9270F33EA51412282687dB4737F7AA79080',
    },
  })
  pool_key: IPoolKey;
}
