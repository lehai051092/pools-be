import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { firstValueFrom, lastValueFrom } from 'rxjs';
import { ALLOW_IMAGE_TYPES } from '@shared/constants/common.constant';
import { AxiosResponse } from 'axios';
import * as cheerio from 'cheerio';

@Injectable()
export class FeaturesService {
  constructor(private readonly httpService: HttpService) {}

  async isImageUrl(url: string) {
    try {
      const response: AxiosResponse = await lastValueFrom(
        this.httpService.get(url, { maxRedirects: 5 }),
      );
      const finalUrl = response.request.res.responseUrl || url;
      const headResponse = await lastValueFrom(this.httpService.head(finalUrl));
      const contentType = headResponse.headers['content-type'];
      let is_image = false;
      let image_type: string | null = null;

      if (contentType && ALLOW_IMAGE_TYPES.includes(contentType)) {
        is_image = true;
        image_type = contentType.split('/')[1];
      }

      return { is_image, url: finalUrl, image_type };
    } catch (error) {
      console.error(`Error validating URL: ${error.message}`);
      return { is_image: false, url: '', image_type: null };
    }
  }

  isValidTelegramUrl(url: string) {
    const telegramUrlPattern = /(https?:\/\/)?(www[.])?(telegram|t)\.me\/([a-zA-Z0-9_+-]*)\/?$/;
    return telegramUrlPattern.test(url);
  }

  async crawlTelegramUrlTeams(url: string) {
    if (!this.isValidTelegramUrl(url)) {
      return { error: 'Invalid Telegram URL' };
    }

    try {
      const response = await firstValueFrom(this.httpService.get(url, { family: 4 }));
      const html = response.data;

      const $ = cheerio.load(html);
      const userName = $('.tgme_page_title').find('span');

      return {
        name: userName.length > 0 ? userName.text() : 'UserName',
        avatar: $('img').attr('src') ?? '/images/telegram.png',
        social_links: {
          name: 'telegram',
          url: url,
        },
      };
    } catch (error) {
      return { error: 'Failed to crawl data' };
    }
  }

  async crawlTelegramUrlEcoSystems(url: string) {
    if (!this.isValidTelegramUrl(url)) {
      return { error: 'Invalid Telegram URL' };
    }

    try {
      const response = await firstValueFrom(this.httpService.get(url, { family: 4 }));
      const html = response.data;

      const $ = cheerio.load(html);
      const useName = $('.tgme_page_title').find('span');
      const notFoundDescription = $('.tgme_page_description > strong').length > 0;

      return {
        name: useName.length > 0 ? useName.text() : 'UserName',
        website: url,
        description: notFoundDescription
          ? 'Telegram Description'
          : $('.tgme_page_description').text(),
        avatar: $('img').attr('src') ?? '/images/telegram.png',
      };
    } catch (error) {
      return { error: 'Failed to crawl data' };
    }
  }
}
