import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  HttpStatus,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CuratorsService } from './curators.service';
import { Public, ResponseMessage } from '@shared/decorators/common.decorator';
import { exampleErrorResponse, exampleSuccessResponse } from '@shared/utils/common.util';
import { curatorMock } from '@shared/utils/mocks/curator.mock';
import { ErrorResponseDto } from '@shared/dto/common.dto';
import { StoreCuratorDto } from './dto/store-curator.dto';

@Controller('curators')
@ApiTags('curators')
export class CuratorsController {
  constructor(private readonly curatorsService: CuratorsService) {}

  @Public()
  @ResponseMessage('Get list curators pagination successfully')
  @Post()
  store(@Body() storeCuratorDto: StoreCuratorDto) {
    return this.curatorsService.store(storeCuratorDto);
  }

  @Public()
  @ResponseMessage('Get list curators pagination successfully')
  @Get()
  @ApiOperation({ summary: 'Get list curators pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse(
    exampleSuccessResponse(
      HttpStatus.OK,
      'Get list curators pagination successfully',
      curatorMock.getList,
    ),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  getCuratorsWithPools(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.curatorsService.getCuratorsWithPools(page, limit);
  }

  @Public()
  @ResponseMessage('Get all curators successfully')
  @Get('all')
  @ApiOperation({ summary: 'Get all curators' })
  @ApiResponse(
    exampleSuccessResponse(HttpStatus.OK, 'Get all curators successfully', curatorMock.getAll),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  getAllCuratorsWithPools() {
    return this.curatorsService.findAll();
  }
}
