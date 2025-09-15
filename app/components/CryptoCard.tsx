'use client';
import React from 'react';

interface Props {
  crypto: any;
}

export default function CryptoCard({ crypto }: Props) {
  const usdQuote = crypto.quotes.find((q: any) => q.name === 'USD');

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 flex justify-between items-center hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center gap-4">
        <img
          src={crypto.icon || '/assets/placeholder.png'}
          alt={crypto.name}
          className="w-10 h-10 rounded-full"
        />
        <div>
          <h2 className="font-semibold text-lg text-gray-900 dark:text-gray-100">{crypto.name}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{crypto.symbol}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-lg text-gray-900 dark:text-gray-100">
          ${usdQuote?.price?.toLocaleString(undefined, { maximumFractionDigits: 2 }) || '-'}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">Rank: {crypto.cmcRank}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Market Cap: ${usdQuote?.marketCap?.toLocaleString() || '-'}
        </p>
      </div>
    </div>
  );
}
