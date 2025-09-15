import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Crypto List',
  description: 'صفحه لیست رمزارزها',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa">
      <body className="bg-gray-50 dark:bg-gray-900 min-h-screen flex flex-col">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 text-center font-extrabold text-2xl shadow-md">
          Crypto List
        </header>

        {/* Main */}
        <main className="flex-1 p-6 sm:p-8 lg:p-12">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white p-6 mt-8 text-center text-sm shadow-inner">
          © 2025 Crypto List. همه حقوق محفوظ است.
        </footer>
      </body>
    </html>
  );
}
