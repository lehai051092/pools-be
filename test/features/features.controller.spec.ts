import { Test, TestingModule } from '@nestjs/testing';
import { FeaturesController } from '../../src/features/features.controller';
import { FeaturesService } from '../../src/features/features.service';

describe('ValidateController', () => {
  let controller: FeaturesController;
  let service: FeaturesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FeaturesController],
      providers: [
        {
          provide: FeaturesService,
          useValue: {
            isImageUrl: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<FeaturesController>(FeaturesController);
    service = module.get<FeaturesService>(FeaturesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('validateImageUrl', () => {
    it('should return true for a valid image url', async () => {
      const url = 'https://example.com/image.jpg';
      jest
        .spyOn(service, 'isImageUrl')
        .mockResolvedValue({ is_image: true, url, image_type: 'jpg' });

      const result = await controller.validateImageUrl(url);
      expect(result).toEqual({ is_image: true, url, image_type: 'jpg' });
    });

    it('should return false for an invalid image url', async () => {
      const url = 'https://example.com/not-an-image.txt';
      jest
        .spyOn(service, 'isImageUrl')
        .mockResolvedValue({ is_image: false, url: '', image_type: '' });

      const result = await controller.validateImageUrl(url);
      expect(result).toEqual({ is_image: false, url: '', image_type: '' });
    });
  });
});
