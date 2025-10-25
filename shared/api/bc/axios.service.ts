import axiosInstanceBlockChain from '@shared/api/bc/axios.api';

const apiService = {
  getPoolData: async (poolId: string) => {
    const query = {
      query: `{
        pool(
          id: "${poolId}"
        ) {
          id
          lockedToken
          totalValueLockedToken0
          totalValueLockedToken1
          liquidity
          volumeToken0
          volumeToken1
          token0Price
          token1Price
          token0 {
            id
            name
            symbol
            decimals
            totalSupply
          }
          token1 {
            id
            name
            symbol
            decimals
            totalSupply
          }
        }
      }`,
    };

    try {
      const response = await axiosInstanceBlockChain.post('', query);
      return response.data;
    } catch (error) {
      console.error('Error fetching user data:', error);
      throw error;
    }
  },

  getTradeData: async (poolIds: string[]) => {
    const query = {
      query: `query {
        trades(
          where: {
            pool_in: [${poolIds}]
          }
          orderBy: timestamp
          first: 1000
          orderDirection: desc
        ) {
          id
          timestamp
          pool {
            id
            token0Price
            token1Price
          }
          token0 {
            id
          }
          token1 {
            id
          }
          amount0Delta
          amount1Delta
          origin
          sender
        }
      }`,
    };

    try {
      const response = await axiosInstanceBlockChain.post('', query);
      return response.data;
    } catch (error) {
      console.error('Error fetching user data:', error);
      throw error;
    }
  },
};

export default apiService;
