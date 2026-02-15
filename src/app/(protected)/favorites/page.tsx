'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Input';
import { generateWhatsAppUrl } from '@/lib/client-utils';

interface Favorite {
  id: string;
  professionalId: string;
  personalNotes: string | null;
  professional: {
    id: string;
    name: string;
    professionType: string;
    area: string;
    phone: string;
    image: string | null;
    averageRating: number;
    reviewsCount: number;
  };
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const [notesText, setNotesText] = useState('');

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/favorites');
      const data = await res.json();
      setFavorites(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleRemoveFavorite = async (professionalId: string) => {
    await fetch('/api/favorites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ professionalId }),
    });
    setFavorites((prev) => prev.filter((f) => f.professionalId !== professionalId));
  };

  const handleSaveNotes = async (professionalId: string) => {
    await fetch('/api/favorites', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ professionalId, personalNotes: notesText }),
    });
    setFavorites((prev) =>
      prev.map((f) =>
        f.professionalId === professionalId ? { ...f, personalNotes: notesText } : f
      )
    );
    setEditingNotes(null);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">המועדפים שלי</h1>
      <p className="text-gray-500 text-sm mb-8">בעלי המקצוע ששמרת עם הערות פרטיות</p>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
        </div>
      ) : favorites.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg">עדיין לא הוספת מועדפים</p>
          <p className="text-gray-300 text-sm mt-2">לחצו על הלב בכרטיס בעל המקצוע כדי להוסיף</p>
        </div>
      ) : (
        <div className="space-y-4">
          {favorites.map((fav) => (
            <Card key={fav.id} className="p-5">
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-14 h-14 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                  {fav.professional.image ? (
                    <img
                      src={fav.professional.image}
                      alt={fav.professional.name}
                      className="w-full h-full rounded-xl object-cover"
                    />
                  ) : (
                    <span className="text-xl font-bold text-primary-600">
                      {fav.professional.name.charAt(0)}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-gray-800">{fav.professional.name}</h3>
                    <div className="flex items-center gap-2">
                      <a
                        href={generateWhatsAppUrl(fav.professional.phone, fav.professional.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                      </a>
                      <button
                        onClick={() => handleRemoveFavorite(fav.professionalId)}
                        className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <span className="bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full text-xs font-medium">
                      {fav.professional.professionType}
                    </span>
                    <span>{fav.professional.area}</span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                      {fav.professional.averageRating.toFixed(1)}
                    </span>
                  </div>

                  {/* Personal notes */}
                  {editingNotes === fav.professionalId ? (
                    <div className="mt-3">
                      <Textarea
                        value={notesText}
                        onChange={(e) => setNotesText(e.target.value)}
                        placeholder="הערות פרטיות..."
                        rows={2}
                      />
                      <div className="flex gap-2 mt-2">
                        <Button size="sm" onClick={() => handleSaveNotes(fav.professionalId)}>
                          שמור
                        </Button>
                        <Button size="sm" variant="secondary" onClick={() => setEditingNotes(null)}>
                          ביטול
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div
                      className="mt-2 text-sm text-gray-500 bg-gray-50 rounded-lg p-3 cursor-pointer hover:bg-gray-100 transition-colors"
                      onClick={() => {
                        setEditingNotes(fav.professionalId);
                        setNotesText(fav.personalNotes || '');
                      }}
                    >
                      {fav.personalNotes || 'לחצו להוספת הערות פרטיות...'}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
