import { Controller, Post, HttpStatus, Body } from '@nestjs/common';
import { Public, ResponseMessage } from '@shared/decorators/common.decorator';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { exampleErrorResponse, exampleSuccessResponse } from '@shared/utils/common.util';
import { ErrorResponseDto } from '@shared/dto/common.dto';
import { projectRequestMock } from '@shared/utils/mocks/project-request.mock';
import { BugReportService } from './bug_report.service';
import { StoreBugReportDto } from './dto/store-bug-report.dto';

@Controller('bug-report')
@ApiTags('bug report')
export class BugReportController {
  constructor(private readonly bugReportService: BugReportService) {}

  @Public()
  @ResponseMessage('Save bug report successfully')
  @Post()
  @ApiOperation({ summary: 'Save bug report' })
  @ApiResponse(
    exampleSuccessResponse(
      HttpStatus.CREATED,
      'Save bug report successfully',
      projectRequestMock.store,
    ),
  )
  @ApiResponse(exampleErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR, ErrorResponseDto))
  async store(@Body() storeBugReportDto: StoreBugReportDto) {
    return this.bugReportService.storeBugReport(storeBugReportDto);
  }
}
