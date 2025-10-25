import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsIn,
  IsNotEmpty,
  IsString,
  ValidateNested,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  CuratorSocialLink,
  CuratorType,
  CuratorSocialType,
} from '../entity/curator-request.entity';

class SocialLinkDto {
  @IsEnum(CuratorSocialType)
  name: string;

  @IsNotEmpty()
  @IsString()
  url: string;
}

const services = [
  'x_promote',
  'pr',
  'advisory',
  'marketing',
  'comunity_engagement',
  'content_creation',
];

export class StoreCuratorRequestDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'curator A' })
  name: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'company B' })
  organization: string;

  @IsEnum(CuratorType)
  @ApiProperty({
    enum: Object.values(CuratorType),
    example: CuratorType.CURATOR,
  })
  @Transform(({ value }) => Number(value))
  type: CuratorType;

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SocialLinkDto)
  @ApiProperty({ type: SocialLinkDto, example: [{ name: 'telegram', url: 't.me/example' }] })
  social_links: CuratorSocialLink[];

  @IsArray()
  @IsIn(services, { each: true })
  @ApiProperty({ type: Array, example: ['x_promote', 'pr', 'content_creation'] })
  services: string[];

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'curator X' })
  refer_user: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'I am interested by...' })
  interested_by: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'I am an expert in ...' })
  contribution: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'I have years of experience ...' })
  experience: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'description of services' })
  description: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: '0x2aCbF46074cd21Ad8646B72010444778dd123456' })
  wallet_address: string;

  @IsBoolean()
  @ApiProperty({ type: Boolean })
  accept_term: boolean;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'mailme@gmail.com' })
  email_address: string;
}
