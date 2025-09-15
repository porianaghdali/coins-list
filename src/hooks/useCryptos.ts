'use client';
import { useEffect, useState } from 'react';
import { fetchCryptos } from '../api/coinmarketcap';
import { useIndexedDB } from './useIndexedDB';
import { useCryptoStore } from '../store/cryptoStore';

const PAGE_SIZE = 50;
const INITIAL_LOAD = 10;

export const useCryptos = () => {
  const { getAll, setMany } = useIndexedDB();
  const { cryptos, setCryptos, page, setPage } = useCryptoStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadInitial = async () => {
      setLoading(true);
      try {
        // ابتدا از IndexedDB بخوان
        const localData = await getAll();
        if (localData.length) {
          setCryptos(localData.slice(0, INITIAL_LOAD));
        }

        // بعد داده‌ها را از API سرور بگیر
        const apiData = await fetchCryptos(1, 100); // ۱۰۰ رمزارز برای Pagination
        setMany(apiData);
        // نمایش initial 10 رمزارز
        setCryptos(apiData.slice(0, INITIAL_LOAD + (page - 1) * PAGE_SIZE));
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadInitial();
  }, [page]);

  const loadMore = () => setPage(page + 1);

  // تعداد صفحات را برای Pagination محاسبه کن
  const totalPages = Math.ceil(100 / PAGE_SIZE); // اگر همیشه ۱۰۰ رمزارز بخوایم

  return { cryptos, loading, error, page, totalPages, loadMore };
};
