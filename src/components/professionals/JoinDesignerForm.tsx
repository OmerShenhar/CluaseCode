'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';

interface Props {
  onSuccess: () => void;
}

export function JoinDesignerForm({ onSuccess }: Props) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    portfolioLink: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/designer-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">הבקשה נשלחה בהצלחה!</h3>
        <p className="text-gray-500">נחזור אליך בהקדם לאחר בדיקת הבקשה.</p>
        <Button className="mt-6" onClick={onSuccess}>סגור</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="שם מלא"
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="הכנס/י שם מלא"
      />
      <Input
        label="אימייל"
        type="email"
        required
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="example@mail.com"
      />
      <Input
        label="קישור לפורטפוליו (אופציונלי)"
        value={form.portfolioLink}
        onChange={(e) => setForm({ ...form, portfolioLink: e.target.value })}
        placeholder="https://..."
      />
      <Textarea
        label="הודעה (אופציונלי)"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        placeholder="ספרו לנו קצת על עצמכם..."
        rows={3}
      />
      <Button type="submit" loading={loading} className="w-full">
        שלח בקשה
      </Button>
    </form>
  );
}
