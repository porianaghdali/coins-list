'use client';
import React from 'react';

interface Props {
  count?: number;
}

export default function Skeleton({ count = 5 }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md flex justify-between items-center"
        >
          {/* چپ: آیکون + نام */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
            <div className="space-y-2">
              <div className="w-24 h-5 bg-gray-300 dark:bg-gray-700 rounded"></div>
              <div className="w-16 h-3 bg-gray-200 dark:bg-gray-600 rounded"></div>
            </div>
          </div>

          {/* راست: قیمت و رتبه */}
          <div className="space-y-2 text-right">
            <div className="w-20 h-5 bg-gray-300 dark:bg-gray-700 rounded"></div>
            <div className="w-16 h-3 bg-gray-200 dark:bg-gray-600 rounded"></div>
            <div className="w-24 h-3 bg-gray-200 dark:bg-gray-600 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
