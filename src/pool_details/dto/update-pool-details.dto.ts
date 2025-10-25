import { IsOptional, IsString, IsDateString, IsNumber, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsBiggerThanOrEqual } from '@shared/validators/is-bigger-than-or-equal.decorator';

export class UpdatePoolDetailsDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ type: String })
  curator_comments?: string;

  @IsOptional()
  @IsDateString()
  @ApiProperty({ type: BigInt })
  token_vesting_start?: string;

  @IsOptional()
  @ApiProperty({ type: BigInt })
  token_vesting_end?: string;

  @IsOptional()
  @IsDateString()
  @ApiProperty({ type: BigInt })
  cliff_date?: string;

  @IsOptional()
  @IsDateString()
  @ApiProperty({ type: BigInt })
  cliff_end_date?: string;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ type: Number })
  starting_balance?: number;

  @IsNumber()
  @IsPositive()
  @ApiProperty({ type: Number, example: 100 })
  min_price: number;

  @IsBiggerThanOrEqual('min_price', {
    message: 'max_price must be bigger than or equal to min_price',
  })
  @IsNumber()
  @IsPositive()
  @ApiProperty({ type: Number, example: 100 })
  max_price: number;
}
