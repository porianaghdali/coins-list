'use client';
import React from 'react';
import CryptoCard from './CryptoCard';
import Skeleton from './Skeleton';
import { useCryptos } from '../../src/hooks/useCryptos';
import Pagination from './Pagination';
import { useCryptoStore } from '../../src/store/cryptoStore';

export default function CryptoList() {
  const { cryptos, loading, error, page, totalPages, loadMore } = useCryptos();
  const { setPage } = useCryptoStore();

  if (loading)
    return <Skeleton count={10} />;
  
  if (error) return <div className="text-red-500 p-6">{error}</div>;

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-8 px-4 sm:px-6 lg:px-12">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        لیست رمزارزها
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cryptos.map((c: any) => (
          <CryptoCard key={c.id} crypto={c} />
        ))}
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        setPage={setPage}
        loadMore={loadMore}
      />
    </div>
  );
}
