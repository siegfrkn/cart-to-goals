import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Cart to Goals',
  description: 'Turn shopping savings into financial goals',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen">
          <nav className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex items-center">
                  <span className="text-xl font-bold text-primary-600">Cart to Goals</span>
                </div>
                <div className="flex items-center space-x-4">
                  <a href="/" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                    Dashboard
                  </a>
                  <a href="/shopping" className="text-gray-500 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                    Shopping Lists
                  </a>
                  <a href="/vaults" className="text-gray-500 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                    Savings Vaults
                  </a>
                </div>
              </div>
            </div>
          </nav>
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
