import { IsOptional, IsString, IsNumber, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TradeType } from '@shared/enums/common.enum';

export class UpdateTradeDto {
  @IsOptional()
  @IsEnum(TradeType)
  @ApiProperty({ enum: TradeType })
  trade_type: TradeType;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ type: Number })
  trade_amount?: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ type: Number })
  trade_price?: number;

  @IsOptional()
  @ApiProperty({ type: BigInt })
  trade_date?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ type: String })
  trade_name: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ type: String })
  account: string;
}
