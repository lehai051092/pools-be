import { Test, TestingModule } from '@nestjs/testing';
import { projectRequestMock } from '@shared/utils/mocks/project-request.mock';
import { BugReportController } from '../../src/bug_report/bug_report.controller';
import { BugReportService } from '../../src/bug_report/bug_report.service';
import { StoreBugReportDto } from '../../src/bug_report/dto/store-bug-report.dto';
import { BugReportBrowser, DEVICE_OS } from '../../src/bug_report/entity/bug-report.entity';

describe('BugReportController', () => {
  let controller: BugReportController;
  let service: BugReportService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BugReportController],
      providers: [
        {
          provide: BugReportService,
          useValue: {
            storeBugReport: jest.fn().mockResolvedValue({
              message: 'Save bug report successfully',
              data: projectRequestMock.store,
            }),
          },
        },
      ],
    }).compile();

    controller = module.get<BugReportController>(BugReportController);
    service = module.get<BugReportService>(BugReportService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('store', () => {
    it('should save the bug report successfully', async () => {
      const dto: StoreBugReportDto = {
        discord: 'discordUser',
        description: 'I found a bug in feature...',
        browser: BugReportBrowser.CHROME,
        device_os: DEVICE_OS.WINDOWS,
        email_address: 'mailme@gmail.com',
      };

      const result = await controller.store(dto);

      expect(result).toEqual({
        message: 'Save bug report successfully',
        data: projectRequestMock.store,
      });
      expect(service.storeBugReport).toHaveBeenCalledWith(dto);
    });

    it('should handle errors', async () => {
      const dto: StoreBugReportDto = {
        discord: 'discordUser',
        description: 'I found a bug in feature...',
        browser: BugReportBrowser.CHROME,
        device_os: DEVICE_OS.WINDOWS,
        email_address: 'mailme@gmail.com',
      };

      jest
        .spyOn(service, 'storeBugReport')
        .mockRejectedValueOnce(new Error('Internal Server Error'));

      try {
        await controller.store(dto);
      } catch (error) {
        expect(error).toBeInstanceOf(Error);
        expect(error.message).toBe('Internal Server Error');
      }
    });
  });
});
