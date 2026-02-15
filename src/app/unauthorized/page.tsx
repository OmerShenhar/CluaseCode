'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">אין גישה</h1>
        <p className="text-gray-500 mb-6">
          הפלטפורמה פתוחה למעצבי פנים מאושרים בלבד. אם את/ה מעצב/ת פנים, אנא הגש/י בקשת הצטרפות.
        </p>
        <Link href="/">
          <Button>חזרה לדף הראשי</Button>
        </Link>
      </div>
    </div>
  );
}
