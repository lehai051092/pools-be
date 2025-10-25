import { Controller, Get, HttpStatus, Query } from '@nestjs/common';
import { FeaturesService } from './features.service';
import { Public, ResponseMessage } from '@shared/decorators/common.decorator';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { exampleErrorResponse, exampleSuccessResponse } from '@shared/utils/common.util';
import { ErrorResponseDto } from '@shared/dto/common.dto';
import { ValidateMock } from '@shared/utils/mocks/validate.mock';

@Controller('features')
@ApiTags('features')
export class FeaturesController {
  constructor(private readonly featuresService: FeaturesService) {}

  @Public()
  @ResponseMessage('Validate image url')
  @Get('validate-image')
  @ApiOperation({ summary: 'Validate image url' })
  @ApiResponse(
    exampleSuccessResponse(HttpStatus.OK, 'Validate image url', ValidateMock.validateImage),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async validateImageUrl(@Query('url') url: string) {
    return await this.featuresService.isImageUrl(url);
  }

  @Public()
  @ResponseMessage('Crawl teams')
  @Get('crawl-teams')
  @ApiOperation({ summary: 'Crawl teams' })
  @ApiResponse(exampleSuccessResponse(HttpStatus.OK, 'Crawl teams', ValidateMock.crawlTeams))
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  crawlTelegramUrlTeams(@Query('url') url: string) {
    return this.featuresService.crawlTelegramUrlTeams(url);
  }

  @Public()
  @ResponseMessage('Crawl eco systems')
  @Get('crawl-eco-systems')
  @ApiOperation({ summary: 'Crawl eco systems' })
  @ApiResponse(
    exampleSuccessResponse(HttpStatus.OK, 'Crawl eco systems', ValidateMock.crawlEcoSystems),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  crawlTelegramUrlEcoSystems(@Query('url') url: string) {
    return this.featuresService.crawlTelegramUrlEcoSystems(url);
  }
}
