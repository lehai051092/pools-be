import { IsArray, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ITeam } from '../../pools/pool.interface';

export class StoreTeamMemberDto {
  @IsNotEmpty()
  @IsNumber()
  @ApiProperty()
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
  team_members: ITeam[];
}
