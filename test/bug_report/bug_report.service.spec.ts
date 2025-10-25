import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BugReportService } from '../../src/bug_report/bug_report.service';
import {
  BugReportBrowser,
  BugReports,
  DEVICE_OS,
} from '../../src/bug_report/entity/bug-report.entity';
import { StoreBugReportDto } from '../../src/bug_report/dto/store-bug-report.dto';

describe('BugReportService', () => {
  let service: BugReportService;
  let repository: Repository<BugReports>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BugReportService,
        {
          provide: getRepositoryToken(BugReports),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<BugReportService>(BugReportService);
    repository = module.get<Repository<BugReports>>(getRepositoryToken(BugReports));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('storeBugReport', () => {
    it('should save the bug report and return the id and created_at', async () => {
      const dto: StoreBugReportDto = {
        discord: 'discordUser',
        description: 'I found a bug in feature...',
        browser: BugReportBrowser.CHROME,
        device_os: DEVICE_OS.WINDOWS,
        email_address: 'mailme@gmail.com',
      };

      const savedBugReport = {
        id: 1,
        created_at: new Date(),
        ...dto,
      };

      jest.spyOn(repository, 'save').mockResolvedValue(savedBugReport as BugReports);

      const result = await service.storeBugReport(dto);

      expect(result).toEqual({
        id: savedBugReport.id,
        created_at: savedBugReport.created_at,
      });
      expect(repository.save).toHaveBeenCalledWith(dto);
    });

    it('should handle errors', async () => {
      const dto: StoreBugReportDto = {
        discord: 'discordUser',
        description: 'I found a bug in feature...',
        browser: BugReportBrowser.CHROME,
        device_os: DEVICE_OS.WINDOWS,
        email_address: 'mailme@gmail.com',
      };

      jest.spyOn(repository, 'save').mockRejectedValue(new Error('Internal Server Error'));

      await expect(service.storeBugReport(dto)).rejects.toThrow('Internal Server Error');
    });
  });
});
