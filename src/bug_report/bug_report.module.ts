import { Module } from '@nestjs/common';
import { BugReportController } from './bug_report.controller';
import { BugReportService } from './bug_report.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BugReports } from './entity/bug-report.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BugReports])],
  controllers: [BugReportController],
  providers: [BugReportService],
})
export class BugReportModule {}
