import { config } from 'dotenv';

config();

export const cloudflareConfig = {
  region: process.env.CLOUDFLARE_REGION || 'auto',
  endpoint: process.env.CLOUDFLARE_ENDPOINT,
  accessKeyID: process.env.CLOUDFLARE_ACCESS_KEY,
  secretAccessKey: process.env.CLOUDFLARE_SECRET_KEY,
  bucket: process.env.CLOUDFLARE_BUCKET,
};
