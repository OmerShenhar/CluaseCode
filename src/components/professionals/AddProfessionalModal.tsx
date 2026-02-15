'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';

const PROFESSION_TYPES = [
  'חשמלאי', 'אינסטלטור', 'נגר', 'צבע', 'שיפוצניק', 'מזגנים',
  'אלומיניום', 'ריצוף', 'גבס', 'מסגר', 'גנן', 'מטבחים', 'אחר',
];

const AREAS = [
  'צפון', 'מרכז', 'דרום', 'ירושלים', 'שרון', 'שפלה', 'ארצי',
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AddProfessionalModal({ isOpen, onClose, onSuccess }: Props) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    professionType: '',
    phone: '',
    area: '',
    description: '',
    image: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/professionals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setForm({ name: '', professionType: '', phone: '', area: '', description: '', image: '' });
        onSuccess();
        onClose();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="הוספת בעל/ת מקצוע חדש/ה">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="שם"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="שם בעל/ת המקצוע"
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
          label="תיאור (אופציונלי)"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="תיאור קצר..."
          rows={3}
        />
        <Input
          label="קישור לתמונה (אופציונלי)"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          placeholder="https://..."
        />
        <Button type="submit" loading={loading} className="w-full">
          הוסף (ממתין לאישור)
        </Button>
      </form>
    </Modal>
  );
}
