import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumberString,
  IsString,
  ValidateNested,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { RequestProjectContactMethod, RequestProjectMarketing } from '@shared/enums/common.enum';
import { SocialLinkDto } from 'src/pools/dto/store-pool.dto';
import { ISocialLink } from 'src/pools/pool.interface';
import { Transform, Type } from 'class-transformer';

export class ContactMethodsDto {
  @IsEnum(RequestProjectContactMethod)
  name: RequestProjectContactMethod;

  @IsString()
  value: string;
}

export class StoreProjectRequestDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'pj1' })
  project_name: string;

  @IsArray()
  @ApiProperty({
    type: [SocialLinkDto],
    example: [
      { name: 'website', url: 'https://projectwebsite.com' },
      { name: 'twitter', url: 'https://twitter.com/project' },
    ],
  })
  social_links: ISocialLink[];

  @ApiProperty({ type: BigInt, example: '2024-06-19' })
  target_date: string;

  @IsNotEmpty()
  @IsNumberString()
  @ApiProperty({ type: String })
  target_raise: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  pitch_deck: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  product_doc: string;

  @IsNotEmpty()
  @IsNumberString()
  @ApiProperty({ type: String })
  available_percent: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  support_doc: string;

  @IsEnum(RequestProjectMarketing)
  @ApiProperty({
    enum: Object.values(RequestProjectMarketing),
    example: RequestProjectMarketing.X_POST,
  })
  @Transform(({ value }) => Number(value))
  marketing_type: RequestProjectMarketing;

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ContactMethodsDto)
  @ApiProperty({ type: ContactMethodsDto, example: [{ name: 'telegram', value: 't.me/example' }] })
  contacts: ContactMethodsDto[];

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String })
  email_address: string;
}
