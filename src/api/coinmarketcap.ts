// src/api/coinmarketcap.ts
import axios from 'axios';

export const fetchCryptos = async (start = 1, limit = 50) => {
  const res = await axios.get(`/api/coinmarketcap`);
  return res.data?.data?.cryptoCurrencyList || [];
};
