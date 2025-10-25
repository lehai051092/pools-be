import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { BugReportBrowser, DEVICE_OS } from '../entity/bug-report.entity';

export class StoreBugReportDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'discord' })
  discord: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'I found a bug in feature...' })
  description: string;

  @IsEnum(BugReportBrowser)
  @ApiProperty({
    enum: Object.values(BugReportBrowser),
    example: BugReportBrowser.CHROME,
  })
  browser: BugReportBrowser;

  @IsEnum(DEVICE_OS)
  @ApiProperty({
    enum: Object.values(DEVICE_OS),
    example: DEVICE_OS.WINDOWS,
  })
  device_os: DEVICE_OS;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ type: String, example: 'mailme@gmail.com' })
  email_address: string;
}
