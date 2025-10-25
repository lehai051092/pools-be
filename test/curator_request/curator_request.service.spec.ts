import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CuratorRequestService } from '../../src/curator_request/curator_request.service';
import {
  CuratorRequests,
  CuratorSocialType,
  CuratorType,
} from '../../src/curator_request/entity/curator-request.entity';
import { StoreCuratorRequestDto } from '../../src/curator_request/dto/store-curator-request.dto';

describe('CuratorRequestService', () => {
  let service: CuratorRequestService;
  let repository: Repository<CuratorRequests>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CuratorRequestService,
        {
          provide: getRepositoryToken(CuratorRequests),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<CuratorRequestService>(CuratorRequestService);
    repository = module.get<Repository<CuratorRequests>>(getRepositoryToken(CuratorRequests));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('storeCuratortRequest', () => {
    it('should save the curator request and return the id and created_at', async () => {
      const dto: StoreCuratorRequestDto = {
        name: 'curator A',
        organization: 'company B',
        type: CuratorType.CURATOR,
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

      const saveData = {
        ...dto,
        services: dto.services.join(),
      };

      const savedRequest = {
        id: 1,
        created_at: new Date(),
        ...saveData,
      };

      jest.spyOn(repository, 'save').mockResolvedValue(savedRequest as CuratorRequests);

      const result = await service.storeCuratortRequest(dto);

      expect(result).toEqual({
        id: savedRequest.id,
        created_at: savedRequest.created_at,
      });
      expect(repository.save).toHaveBeenCalledWith(saveData);
    });

    it('should handle errors', async () => {
      const dto: StoreCuratorRequestDto = {
        name: 'curator A',
        organization: 'company B',
        type: CuratorType.CURATOR,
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

      jest.spyOn(repository, 'save').mockRejectedValue(new Error('Internal Server Error'));

      await expect(service.storeCuratortRequest(dto)).rejects.toThrow('Internal Server Error');
    });
  });
});
