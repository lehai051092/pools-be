import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { EthersService } from './ethers.service';
import { Public, ResponseMessage } from '@shared/decorators/common.decorator';
import { exampleErrorResponse, exampleSuccessResponse } from '@shared/utils/common.util';
import { ErrorResponseDto } from '@shared/dto/common.dto';
import { ethersMock } from '@shared/utils/mocks/ethers.mock';

@Controller('ethers')
@ApiTags('ethers')
export class EthersController {
  constructor(private readonly ethersService: EthersService) {}

  @Public()
  @ResponseMessage('Get Ether Last Price')
  @Get('eth-last-price')
  @ApiOperation({ summary: 'Get Ether Last Price' })
  @ApiResponse(
    exampleSuccessResponse(HttpStatus.OK, 'Get Ether Last Price', ethersMock.getEtherLastPrice),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  getEtherLastPrice() {
    return this.ethersService.findByType('ETH');
  }
}
