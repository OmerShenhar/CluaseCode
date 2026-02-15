'use client';

import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { useState } from 'react';

export function Navbar() {
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = (session?.user as any)?.role === 'admin';

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/home" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary-600">Elephant Design</span>
            <span className="text-sm text-gray-400 hidden sm:inline">תכלס ממליצות</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/home" className="text-gray-600 hover:text-primary-600 transition-colors font-medium">
              ראשי
            </Link>
            <Link href="/favorites" className="text-gray-600 hover:text-primary-600 transition-colors font-medium">
              מועדפים
            </Link>
            {isAdmin && (
              <Link href="/admin" className="text-gray-600 hover:text-primary-600 transition-colors font-medium">
                ניהול
              </Link>
            )}
            <div className="flex items-center gap-3 mr-4 border-r border-gray-200 pr-4">
              <span className="text-sm text-gray-500">{session?.user?.name}</span>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="text-sm text-red-500 hover:text-red-700 transition-colors"
              >
                יציאה
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-3 border-t border-gray-100 animate-fade-in">
            <Link href="/home" className="block py-2 text-gray-600 hover:text-primary-600" onClick={() => setMenuOpen(false)}>
              ראשי
            </Link>
            <Link href="/favorites" className="block py-2 text-gray-600 hover:text-primary-600" onClick={() => setMenuOpen(false)}>
              מועדפים
            </Link>
            {isAdmin && (
              <Link href="/admin" className="block py-2 text-gray-600 hover:text-primary-600" onClick={() => setMenuOpen(false)}>
                ניהול
              </Link>
            )}
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="block w-full text-right py-2 text-red-500 hover:text-red-700"
            >
              יציאה
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
