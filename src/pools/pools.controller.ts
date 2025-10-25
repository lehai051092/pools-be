import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { PoolsService } from './pools.service';
import { Public, ResponseMessage } from '@shared/decorators/common.decorator';
import { StorePoolDto } from './dto/store-pool.dto';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { exampleErrorResponse, exampleSuccessResponse } from '@shared/utils/common.util';
import { ErrorResponseDto } from '@shared/dto/common.dto';
import { PoolMock } from '@shared/utils/mocks/pool.mock';
import { IPaginationOptions } from 'nestjs-typeorm-paginate';
import { IPoolFilters } from './pool.interface';
import { E_STATUS, SortOrder, TradeType } from '@shared/enums/common.enum';
import { UpdatePausePoolDto } from './dto/update-pool.dto';
import { ChartPoolDto } from './dto/chart-pool.dto';

@Controller('pools')
@ApiTags('pools')
export class PoolsController {
  constructor(private readonly poolsService: PoolsService) {}

  @ResponseMessage('New pool created successfully')
  @Post()
  @ApiOperation({ summary: 'Store new a pool' })
  @ApiResponse(
    exampleSuccessResponse(HttpStatus.CREATED, 'New pool created successfully', PoolMock.store),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  store(@Body() storePoolDto: StorePoolDto) {
    return this.poolsService.store(storePoolDto);
  }

  @Public()
  @ResponseMessage('Get list live pools successfully')
  @Get('/live-pool')
  @ApiOperation({ summary: 'Get list live pools' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse(
    exampleSuccessResponse(
      HttpStatus.OK,
      'Get list live pools successfully',
      PoolMock.listLivePool,
    ),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async findToLivePools(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    const poolFilters: IPoolFilters = {
      status: [E_STATUS.LIVE, E_STATUS.UPCOMING],
    };
    return this.poolsService.findWithFilters(poolFilters, { page, limit });
  }

  @Public()
  @ResponseMessage('Get list completed pools successfully')
  @Get('/complete-pool')
  @ApiOperation({ summary: 'Get list completed pools' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse(
    exampleSuccessResponse(
      HttpStatus.OK,
      'Get list completed pools successfully',
      PoolMock.listCompletePool,
    ),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async findCompletePools(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    const poolFilters: IPoolFilters = {
      status: E_STATUS.COMPLETED,
    };
    return this.poolsService.findWithFilters(poolFilters, { page, limit });
  }

  @Public()
  @ResponseMessage('Get pool information successfully')
  @Get(':contract_address/information')
  @ApiOperation({ summary: 'Get pool information' })
  @ApiResponse(
    exampleSuccessResponse(
      HttpStatus.OK,
      'Get pool information successfully',
      PoolMock.poolWithInformation,
    ),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async findInformationInPool(@Param('contract_address') contractAddress: string) {
    return this.poolsService.findPoolInformation(contractAddress);
  }

  @Public()
  @ResponseMessage("Get pool's trade history successfully")
  @Get(':contract_address/trades')
  @ApiOperation({ summary: "Get pool's trade history" })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'sort', required: false, enum: SortOrder, example: SortOrder.ASC })
  @ApiQuery({ name: 'type', required: false, enum: TradeType, example: TradeType.SELL })
  @ApiResponse(
    exampleSuccessResponse(
      HttpStatus.OK,
      "Get pool's trade history successfully",
      PoolMock.poolTrades,
    ),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async findTradesInPool(
    @Param('contract_address') contractAddress: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('sort') sort: SortOrder = SortOrder.DESC,
    @Query('type') type: TradeType | '' = '',
  ) {
    const options: IPaginationOptions = { page, limit };
    return this.poolsService.findTradesInPool(contractAddress, options, type, sort);
  }

  @Public()
  @ResponseMessage('Get pool chart data successfully')
  @Post('/chart')
  @ApiResponse(
    exampleSuccessResponse(HttpStatus.OK, 'Get pool chart data successfully', PoolMock.poolChart),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async getChartData(@Body() chartPoolDto: ChartPoolDto) {
    const { contract_address, liquidity_info, pool_key } = chartPoolDto;
    return this.poolsService.getChartData(contract_address, liquidity_info, pool_key);
  }

  @Public()
  @Get(':contract_address/statistics')
  @ResponseMessage('Get statistics of pool successfully')
  @ApiOperation({ summary: 'Get statistics of pool' })
  @ApiResponse(
    exampleSuccessResponse(
      HttpStatus.OK,
      'Get statistics of pool successfully',
      PoolMock.statistics,
    ),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async getStatistics(@Param('contract_address') contractAddress: string) {
    return this.poolsService.getPoolStatistics(contractAddress);
  }

  @Patch(':contract_address/paused')
  @ResponseMessage('Update pool paused successfully')
  @ApiOperation({ summary: 'Update pool paused' })
  @ApiResponse(
    exampleSuccessResponse(HttpStatus.OK, 'Update pool paused successfully', PoolMock.updatePaused),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async updatePaused(
    @Param('contract_address') contract_address: string,
    @Body() updatePausePoolDto: UpdatePausePoolDto,
  ) {
    return this.poolsService.updatePauseStatusByContractAddress(
      contract_address,
      updatePausePoolDto.is_paused,
    );
  }
}
