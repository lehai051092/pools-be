import { Controller, Post, HttpStatus, Body } from '@nestjs/common';
import { Public, ResponseMessage } from '@shared/decorators/common.decorator';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { exampleErrorResponse, exampleSuccessResponse } from '@shared/utils/common.util';
import { ErrorResponseDto } from '@shared/dto/common.dto';
import { projectRequestMock } from '@shared/utils/mocks/project-request.mock';
import { CuratorRequestService } from './curator_request.service';
import { StoreCuratorRequestDto } from './dto/store-curator-request.dto';

@Controller('curator-request')
@ApiTags('curator request')
export class CuratorRequestController {
  constructor(private readonly curatorRequestService: CuratorRequestService) {}

  @Public()
  @ResponseMessage('Save curator request successfully')
  @Post()
  @ApiOperation({ summary: 'Save curator request' })
  @ApiResponse(
    exampleSuccessResponse(
      HttpStatus.CREATED,
      'Save curator request successfully',
      projectRequestMock.store,
    ),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async store(@Body() storeCuratorRequestDto: StoreCuratorRequestDto) {
    return this.curatorRequestService.storeCuratortRequest(storeCuratorRequestDto);
  }
}
