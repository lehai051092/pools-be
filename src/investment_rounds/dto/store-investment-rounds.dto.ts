import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class StoreInvestmentRoundsDto {
  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ type: Number })
  pool_id: number;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  name: string;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ type: Number })
  tge: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ type: Number })
  vesting_length: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ type: Number })
  supply_sold: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ type: Number })
  raise_amount: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ type: Number })
  round_valuation: number;
}
