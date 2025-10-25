import { IsBoolean, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdatePausePoolDto {
  @IsNotEmpty()
  @IsBoolean()
  @ApiProperty({ type: Boolean, example: false })
  is_paused: boolean;
}
