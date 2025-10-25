import { Test, TestingModule } from '@nestjs/testing';
import { S3Client } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';
import { CloudflareService } from '../../src/cloudflare/cloudflare.service';

jest.mock('@aws-sdk/client-s3');
jest.mock('uuid', () => ({
  v4: jest.fn(),
}));

describe('CloudflareService', () => {
  let service: CloudflareService;
  let s3ClientMock: jest.Mocked<S3Client>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CloudflareService,
        {
          provide: S3Client,
          useValue: {
            send: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<CloudflareService>(CloudflareService);
    s3ClientMock = module.get<S3Client>(S3Client) as jest.Mocked<S3Client>;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('uploadObject', () => {
    it('should upload an object successfully', async () => {
      const mockObject = {
        originalname: 'testfile.png',
        buffer: Buffer.from('test'),
        mimetype: 'image/png',
      };

      const mockFilename = 'mock-uuid.png';
      (uuidv4 as jest.Mock).mockReturnValue('mock-uuid');

      s3ClientMock.send.mockResolvedValue({} as never);

      const result = await service.uploadObject(mockObject);

      expect(result).toBe(mockFilename);
    });
  });
});
