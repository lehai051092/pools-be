import { IsArray, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { CuratorSocialLink } from '../../curator_request/entity/curator-request.entity';
import { SocialLinkDto } from '../../pools/dto/store-pool.dto';

export class StoreCuratorDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  name: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  avatar: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  bio: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SocialLinkDto)
  @ApiProperty({ type: SocialLinkDto, example: [{ name: 'telegram', url: 't.me/example' }] })
  social_links: CuratorSocialLink[];
}
