import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BugReports } from './entity/bug-report.entity';
import { Repository } from 'typeorm';
import { StoreBugReportDto } from './dto/store-bug-report.dto';

@Injectable()
export class BugReportService {
  constructor(
    @InjectRepository(BugReports)
    private readonly bugReportRepository: Repository<BugReports>,
  ) {}

  async storeBugReport(storeBugReportDto: StoreBugReportDto) {
    const request = await this.bugReportRepository.save(storeBugReportDto);
    return {
      id: request.id,
      created_at: request.created_at,
    };
  }
}
