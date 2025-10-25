import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class StoreEtherDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'ETH' })
  type: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: '0.0531993391654279' })
  ethbtc: string;

  @IsNotEmpty()
  @Type(() => Date)
  @ApiProperty({ type: Date, example: '1624961308' })
  ethbtc_timestamp: Date;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: '0.0531993391654279' })
  ethusd: string;

  @IsNotEmpty()
  @Type(() => Date)
  @ApiProperty({ type: Date, example: '1624961308' })
  ethusd_timestamp: Date;
}
