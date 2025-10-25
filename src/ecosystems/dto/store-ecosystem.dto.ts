import { IsArray, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IEcosystem } from '../../pools/pool.interface';

export class StoreEcosystemDto {
  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ type: Number })
  pool_id: number;

  @IsOptional()
  @IsArray()
  @ApiProperty({
    example: [
      {
        name: 'website',
        avatar: 'https://image.com',
        position: 'CEO',
        social_links: { name: 'telegram', url: 'url.com' },
      },
      {
        name: 'website',
        avatar: 'https://image.com',
        position: 'CEO',
        social_links: { name: 'telegram', url: 'url.com' },
      },
    ],
  })
  ecosysyems: IEcosystem[];
}
