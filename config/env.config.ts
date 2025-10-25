import { NODE_ENV_DEV } from '@shared/constants/common.constant';

export const envConfig = () => ({
  // config env
  NODE_ENV: process.env.NODE_ENV || NODE_ENV_DEV,

  // config database
  POSTGRES_HOST: process.env.POSTGRES_HOST,
  POSTGRES_PORT: parseInt(process.env.POSTGRES_PORT, 10) || 5432,
  POSTGRES_USER: process.env.POSTGRES_USER,
  POSTGRES_PASSWORD: process.env.POSTGRES_PASSWORD,
  POSTGRES_DB: process.env.POSTGRES_DB,

  // config cors
  CORS_WHITELIST: process.env.CORS_WHITELIST,

  // ethers infura provider
  JWT_ACCESS_TOKEN_SECRET: process.env.JWT_ACCESS_TOKEN_SECRET,
  JWT_ACCESS_TOKEN_EXPIRATION: process.env.JWT_ACCESS_TOKEN_EXPIRATION,

  // api blockchain
  API_BLOCKCHAIN_URL: process.env.API_BLOCKCHAIN_URL,

  // coins base
  ETH_ADDRESS: process.env.ETH_ADDRESS,
  USDC_ADDRESS: process.env.USDC_ADDRESS,

  // api etherscan
  API_ETHERSCAN_URL: process.env.API_ETHERSCAN_URL,
  API_ETHERSCAN_KEY_TOKEN: process.env.API_ETHERSCAN_KEY_TOKEN,

  // cronjob
  CRONJOB_ENABLED: process.env.CRONJOB_ENABLED,

  // router address
  NEXT_PUBLIC_UNI_LBP_ROUTER_SC: process.env.NEXT_PUBLIC_UNI_LBP_ROUTER_SC,

  // websocket timeout
  WEBSOCKET_TIMEOUT: parseInt(process.env.WEBSOCKET_TIMEOUT) || 5000,
});
