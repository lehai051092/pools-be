import { Body, Controller, HttpStatus, Post } from '@nestjs/common';
import { InvestmentRoundsService } from './investment_rounds.service';
import { StoreInvestmentRoundsDto } from './dto/store-investment-rounds.dto';
import { ResponseMessage } from '@shared/decorators/common.decorator';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { exampleErrorResponse, exampleSuccessResponse } from '@shared/utils/common.util';
import { ErrorResponseDto } from '@shared/dto/common.dto';
import { investmentRoundsMock } from '@shared/utils/mocks/investment-rounds.mock';

@Controller('investment_rounds')
@ApiTags('investment rounds')
export class InvestmentRoundsController {
  constructor(private readonly investmentRoundsService: InvestmentRoundsService) {}

  @ResponseMessage('Store new a investment rounds')
  @Post()
  @ApiOperation({ summary: 'Store new a investment rounds' })
  @ApiResponse(
    exampleSuccessResponse(
      HttpStatus.CREATED,
      'Store new a investment rounds',
      investmentRoundsMock.store,
    ),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  store(@Body() storeInvestmentRounds: StoreInvestmentRoundsDto) {
    return this.investmentRoundsService.store(storeInvestmentRounds);
  }
}
