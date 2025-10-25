import axiosInstanceEtherScan from '@shared/api/etherscan/axios.api';

const apiServiceEtherScan = {
  getEtherLastPrice: async () => {
    try {
      const response = await axiosInstanceEtherScan.get('', {
        params: {
          module: 'stats',
          action: 'ethprice',
          apikey: process.env.API_ETHERSCAN_KEY_TOKEN,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching user data:', error);
      throw error;
    }
  },
};

export default apiServiceEtherScan;
