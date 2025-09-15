'use client';
import React from 'react';

interface Props {
  page: number;
  totalPages: number;
  setPage: (page: number) => void;
  loadMore: () => void;
}

export default function Pagination({ page, totalPages, setPage, loadMore }: Props) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      <div className="flex flex-wrap gap-2 justify-center">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              p === page
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <button
        onClick={loadMore}
        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg shadow-md transition"
      >
        Show More
      </button>
    </div>
  );
}
