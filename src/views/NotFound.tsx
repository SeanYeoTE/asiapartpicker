'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from "react";
import Header from '@/components/Header';
import { useCurrency } from '@/contexts/CurrencyContext';

const NotFound = () => {
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", pathname);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-white">
      <Header currency={currency} onCurrencyChange={setCurrency} />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-8xl font-bold text-gray-200 mb-4">404</h1>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h2>
            <p className="text-xl text-gray-600 mb-8">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
          </div>
          
          <div className="space-y-4">
            <Link 
              href="/" 
              className="slack-button-primary inline-flex items-center"
            >
              Return Home
            </Link>
            <div className="text-center">
              <Link 
                href="/chat" 
                className="text-purple-600 hover:text-purple-700 font-medium"
              >
                Or start building your PC
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <footer className="py-12 border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">© 2025 PC Builder Assistant. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default NotFound;
