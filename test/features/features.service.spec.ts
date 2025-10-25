import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import { of, throwError } from 'rxjs';
import { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { FeaturesService } from '../../src/features/features.service';

describe('ValidateService', () => {
  let service: FeaturesService;
  let httpService: HttpService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FeaturesService,
        {
          provide: HttpService,
          useValue: {
            get: jest.fn(),
            head: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<FeaturesService>(FeaturesService);
    httpService = module.get<HttpService>(HttpService);
  });

  it('should return true and jpeg for a valid jpeg image URL with redirection', async () => {
    const url = 'https://example.com/image.jpg';
    const redirectedUrl = 'https://example.com/redirected-image.jpg';
    const getResponse: AxiosResponse = {
      data: {},
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {
        headers: {},
      } as InternalAxiosRequestConfig,
      request: { res: { responseUrl: redirectedUrl } },
    };
    const headResponse: AxiosResponse = {
      data: {},
      status: 200,
      statusText: 'OK',
      headers: {
        'content-type': 'image/jpeg',
      },
      config: {
        headers: {},
      } as InternalAxiosRequestConfig,
    };

    jest.spyOn(httpService, 'get').mockReturnValue(of(getResponse));
    jest.spyOn(httpService, 'head').mockReturnValue(of(headResponse));

    const result = await service.isImageUrl(url);
    expect(result).toEqual({
      is_image: true,
      url: redirectedUrl,
      image_type: 'jpeg',
    });
  });

  it('should return true and png for a valid png image URL without redirection', async () => {
    const url = 'https://example.com/image.png';
    const getResponse: AxiosResponse = {
      data: {},
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {
        headers: {},
      } as InternalAxiosRequestConfig,
      request: { res: { responseUrl: url } },
    };
    const headResponse: AxiosResponse = {
      data: {},
      status: 200,
      statusText: 'OK',
      headers: {
        'content-type': 'image/png',
      },
      config: {
        headers: {},
      } as InternalAxiosRequestConfig,
    };

    jest.spyOn(httpService, 'get').mockReturnValue(of(getResponse));
    jest.spyOn(httpService, 'head').mockReturnValue(of(headResponse));

    const result = await service.isImageUrl(url);
    expect(result).toEqual({
      is_image: true,
      url: url,
      image_type: 'png',
    });
  });

  it('should return false and null for a non-image URL', async () => {
    const url = 'https://example.com/not-an-image';
    const getResponse: AxiosResponse = {
      data: {},
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {
        headers: {},
      } as InternalAxiosRequestConfig,
      request: { res: { responseUrl: url } },
    };
    const headResponse: AxiosResponse = {
      data: {},
      status: 200,
      statusText: 'OK',
      headers: {
        'content-type': 'text/html',
      },
      config: {
        headers: {},
      } as InternalAxiosRequestConfig,
    };

    jest.spyOn(httpService, 'get').mockReturnValue(of(getResponse));
    jest.spyOn(httpService, 'head').mockReturnValue(of(headResponse));

    const result = await service.isImageUrl(url);
    expect(result).toEqual({
      is_image: false,
      url: url,
      image_type: null,
    });
  });

  it('should return false and null for an invalid URL', async () => {
    const url = 'https://example.com/invalid-url';
    jest.spyOn(httpService, 'get').mockReturnValue(throwError(() => new Error('Network error')));

    const result = await service.isImageUrl(url);
    expect(result).toEqual({ is_image: false, url: '', image_type: null });
  });
});
