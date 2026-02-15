'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';

interface Props {
  onSuccess: () => void;
}

const PROFESSION_TYPES = [
  'חשמלאי', 'אינסטלטור', 'נגר', 'צבע', 'שיפוצניק', 'מזגנים',
  'אלומיניום', 'ריצוף', 'גבס', 'מסגר', 'גנן', 'מטבחים', 'אחר',
];

const AREAS = [
  'צפון', 'מרכז', 'דרום', 'ירושלים', 'שרון', 'שפלה', 'ארצי',
];

export function JoinProfessionalForm({ onSuccess }: Props) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    professionType: '',
    phone: '',
    area: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/join-request', {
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
        <p className="text-gray-500">נחזור אליך בהקדם.</p>
        <Button className="mt-6" onClick={onSuccess}>סגור</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="שם מלא / שם העסק"
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="הכנס שם"
      />
      <div className="w-full">
        <label className="block text-sm font-medium text-gray-700 mb-1">סוג מקצוע</label>
        <select
          required
          value={form.professionType}
          onChange={(e) => setForm({ ...form, professionType: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
        >
          <option value="">בחר מקצוע</option>
          {PROFESSION_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <Input
        label="טלפון"
        type="tel"
        required
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        placeholder="050-0000000"
      />
      <div className="w-full">
        <label className="block text-sm font-medium text-gray-700 mb-1">אזור</label>
        <select
          required
          value={form.area}
          onChange={(e) => setForm({ ...form, area: e.target.value })}
          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
        >
          <option value="">בחר אזור</option>
          {AREAS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>
      <Textarea
        label="הודעה (אופציונלי)"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        placeholder="פרטים נוספים..."
        rows={3}
      />
      <Button type="submit" loading={loading} className="w-full">
        שלח בקשה
      </Button>
    </form>
  );
}
