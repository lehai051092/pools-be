import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';
import { config } from 'dotenv';

config({ path: '.env' });

export const corsConfig: CorsOptions = {
  origin: process.env.CORS_WHITELIST.split(','),
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};
