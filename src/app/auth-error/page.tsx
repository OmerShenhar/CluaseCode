'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">שגיאת התחברות</h1>
        <p className="text-gray-500 mb-6">
          אירעה שגיאה בתהליך ההתחברות. ייתכן שהחשבון שלך אינו מאושר עדיין.
        </p>
        <Link href="/">
          <Button>חזרה לדף הראשי</Button>
        </Link>
      </div>
    </div>
  );
}
