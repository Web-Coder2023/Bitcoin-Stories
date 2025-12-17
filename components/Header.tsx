'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Логотип */}
        <Link 
          href="/" 
          className="flex items-center gap-2 text-xl font-bold text-orange-600 transition-all duration-200 hover:text-orange-700 hover:scale-105"
        >
          <span className="text-2xl">₿</span>
          <span className="hidden sm:inline">Bitcoin Stories</span>
          <span className="sm:hidden">BTC Stories</span>
        </Link>
        
        {/* Десктоп навигация */}
        <nav className="hidden md:flex gap-2">
          <Link 
            href="/" 
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 ${
              pathname === '/' 
                ? 'bg-orange-500 text-white shadow-sm' 
                : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
            }`}
          >
            Главная
          </Link>
          <Link 
            href="/bitcoin" 
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 ${
              pathname === '/bitcoin' 
                ? 'bg-orange-500 text-white shadow-sm' 
                : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
            }`}
          >
            О Bitcoin
          </Link>
        </nav>

        {/* Мобильная кнопка меню */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-400"
          aria-label="Меню"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Мобильное меню */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <nav className="container mx-auto flex flex-col gap-2 p-4">
            <Link 
              href="/" 
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                pathname === '/' 
                  ? 'bg-orange-500 text-white shadow-sm' 
                  : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
              }`}
            >
              Главная
            </Link>
            <Link 
              href="/bitcoin" 
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                pathname === '/bitcoin' 
                  ? 'bg-orange-500 text-white shadow-sm' 
                  : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
              }`}
            >
              О Bitcoin
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
