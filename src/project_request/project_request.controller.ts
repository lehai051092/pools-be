import { Controller, Post, HttpStatus, Body } from '@nestjs/common';
import { ProjectRequestService } from './project_request.service';
import { Public, ResponseMessage } from '@shared/decorators/common.decorator';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { exampleErrorResponse, exampleSuccessResponse } from '@shared/utils/common.util';
import { ErrorResponseDto } from '@shared/dto/common.dto';
import { StoreProjectRequestDto } from './dto/store-project-request.dto';
import { projectRequestMock } from '@shared/utils/mocks/project-request.mock';

@Controller('project-request')
@ApiTags('project request')
export class ProjectRequestController {
  constructor(private readonly projectRequestService: ProjectRequestService) {}

  @Public()
  @ResponseMessage('Save project request successfully')
  @Post()
  @ApiOperation({ summary: 'Save project request' })
  @ApiResponse(
    exampleSuccessResponse(
      HttpStatus.CREATED,
      'Save project request successfully',
      projectRequestMock.store,
    ),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async store(@Body() storeProjectRequestDto: StoreProjectRequestDto) {
    return this.projectRequestService.storeProjectRequest(storeProjectRequestDto);
  }
}
