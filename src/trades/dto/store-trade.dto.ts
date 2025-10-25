import { IsNotEmpty, IsString, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class StoreTradeDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  transaction_hash: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  amount_specified: string;

  @IsNotEmpty()
  @IsBoolean()
  @ApiProperty({ type: Boolean })
  zero_for_one: boolean;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  hook_fee: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  total_bips: string;
}
