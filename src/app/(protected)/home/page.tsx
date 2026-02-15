'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import { ProfessionalCard } from '@/components/professionals/ProfessionalCard';
import { ReviewsModal } from '@/components/reviews/ReviewsModal';
import { AddProfessionalModal } from '@/components/professionals/AddProfessionalModal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const AREAS = ['', 'צפון', 'מרכז', 'דרום', 'ירושלים', 'שרון', 'שפלה', 'ארצי'];
const PROFESSION_TYPES = [
  '', 'חשמלאי', 'אינסטלטור', 'נגר', 'צבע', 'שיפוצניק', 'מזגנים',
  'אלומיניום', 'ריצוף', 'גבס', 'מסגר', 'גנן', 'מטבחים', 'אחר',
];

interface Professional {
  id: string;
  name: string;
  professionType: string;
  area: string;
  description?: string | null;
  phone: string;
  image?: string | null;
  averageRating: number;
  reviewsCount: number;
}

export default function HomePage() {
  const { data: session } = useSession();
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [area, setArea] = useState('');
  const [professionType, setProfessionType] = useState('');
  const [minRating, setMinRating] = useState('');
  const [reviewsModalOpen, setReviewsModalOpen] = useState(false);
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const fetchProfessionals = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (area) params.set('area', area);
    if (professionType) params.set('professionType', professionType);
    if (minRating) params.set('minRating', minRating);

    try {
      const res = await fetch(`/api/professionals?${params}`);
      const data = await res.json();
      setProfessionals(data);
    } finally {
      setLoading(false);
    }
  }, [search, area, professionType, minRating]);

  const fetchFavorites = async () => {
    const res = await fetch('/api/favorites');
    const data = await res.json();
    setFavoriteIds(new Set(data.map((f: any) => f.professionalId)));
  };

  useEffect(() => {
    fetchProfessionals();
    fetchFavorites();
  }, [fetchProfessionals]);

  const handleToggleFavorite = async (professionalId: string) => {
    await fetch('/api/favorites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ professionalId }),
    });
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(professionalId)) next.delete(professionalId);
      else next.add(professionalId);
      return next;
    });
  };

  const handleWhatsAppClick = async (professionalId: string) => {
    await fetch('/api/whatsapp-click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ professionalId }),
    });
  };

  const handleOpenReviews = (professional: Professional) => {
    setSelectedProfessional(professional);
    setReviewsModalOpen(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">בעלי מקצוע</h1>
          <p className="text-gray-500 text-sm mt-1">חפשו, דרגו והמליצו</p>
        </div>
        <Button onClick={() => setAddModalOpen(true)}>
          + הוסף בעל/ת מקצוע
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Input
            placeholder="חיפוש חופשי..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
          >
            <option value="">כל האזורים</option>
            {AREAS.filter(Boolean).map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
          <select
            value={professionType}
            onChange={(e) => setProfessionType(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
          >
            <option value="">כל המקצועות</option>
            {PROFESSION_TYPES.filter(Boolean).map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <select
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
          >
            <option value="">דירוג מינימלי</option>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((r) => (
              <option key={r} value={r}>{r}+</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
        </div>
      ) : professionals.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg">לא נמצאו בעלי מקצוע</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {professionals.map((professional) => (
            <ProfessionalCard
              key={professional.id}
              professional={professional}
              isFavorite={favoriteIds.has(professional.id)}
              onToggleFavorite={handleToggleFavorite}
              onOpenReviews={handleOpenReviews}
              onWhatsAppClick={handleWhatsAppClick}
            />
          ))}
        </div>
      )}

      <ReviewsModal
        isOpen={reviewsModalOpen}
        onClose={() => setReviewsModalOpen(false)}
        professional={selectedProfessional}
        onReviewAdded={fetchProfessionals}
      />

      <AddProfessionalModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSuccess={fetchProfessionals}
      />
    </div>
  );
}
