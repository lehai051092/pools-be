import { Test, TestingModule } from '@nestjs/testing';
import { projectRequestMock } from '@shared/utils/mocks/project-request.mock';
import { CuratorRequestController } from '../../src/curator_request/curator_request.controller';
import { CuratorRequestService } from '../../src/curator_request/curator_request.service';
import { StoreCuratorRequestDto } from '../../src/curator_request/dto/store-curator-request.dto';
import { CuratorSocialType } from '../../src/curator_request/entity/curator-request.entity';

describe('CuratorRequestController', () => {
  let controller: CuratorRequestController;
  let service: CuratorRequestService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CuratorRequestController],
      providers: [
        {
          provide: CuratorRequestService,
          useValue: {
            storeCuratortRequest: jest.fn().mockResolvedValue({
              message: 'Save curator request successfully',
              data: projectRequestMock.store,
            }),
          },
        },
      ],
    }).compile();

    controller = module.get<CuratorRequestController>(CuratorRequestController);
    service = module.get<CuratorRequestService>(CuratorRequestService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('store', () => {
    it('should save the curator request successfully', async () => {
      const dto: StoreCuratorRequestDto = {
        name: 'curator A',
        organization: 'company B',
        type: 1, // Assuming 1 corresponds to a valid CuratorType
        social_links: [{ name: CuratorSocialType.TELEGRAM, url: 't.me/example' }],
        services: ['x_promote', 'pr', 'content_creation'],
        refer_user: 'curator X',
        interested_by: 'I am interested by...',
        contribution: 'I am an expert in ...',
        experience: 'I have years of experience ...',
        description: 'description of services',
        wallet_address: '0x2aCbF46074cd21Ad8646B72010444778dd123456',
        accept_term: true,
        email_address: 'mailme@gmail.com',
      };

      const result = await controller.store(dto);

      expect(result).toEqual({
        message: 'Save curator request successfully',
        data: projectRequestMock.store,
      });
      expect(service.storeCuratortRequest).toHaveBeenCalledWith(dto);
    });

    it('should handle errors', async () => {
      const dto: StoreCuratorRequestDto = {
        name: 'curator A',
        organization: 'company B',
        type: 1, // Assuming 1 corresponds to a valid CuratorType
        social_links: [{ name: CuratorSocialType.TELEGRAM, url: 't.me/example' }],
        services: ['x_promote', 'pr', 'content_creation'],
        refer_user: 'curator X',
        interested_by: 'I am interested by...',
        contribution: 'I am an expert in ...',
        experience: 'I have years of experience ...',
        description: 'description of services',
        wallet_address: '0x2aCbF46074cd21Ad8646B72010444778dd123456',
        accept_term: true,
        email_address: 'mailme@gmail.com',
      };

      jest
        .spyOn(service, 'storeCuratortRequest')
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
