'use client';

import { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Input';

interface Review {
  id: string;
  rating: number;
  text: string;
  isAnonymous: boolean;
  isHidden: boolean;
  createdAt: string;
  user: { id: string; name: string | null; image: string | null };
}

interface Professional {
  id: string;
  name: string;
  averageRating: number;
  reviewsCount: number;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  professional: Professional | null;
  onReviewAdded: () => void;
}

export function ReviewsModal({ isOpen, onClose, professional, onReviewAdded }: Props) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [rating, setRating] = useState(7);
  const [text, setText] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && professional) {
      fetchReviews();
    }
  }, [isOpen, professional]);

  const fetchReviews = async () => {
    if (!professional) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/reviews?professionalId=${professional.id}`);
      const data = await res.json();
      setReviews(data);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!professional) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          professionalId: professional.id,
          rating,
          text,
          isAnonymous,
        }),
      });
      if (res.ok) {
        setText('');
        setRating(7);
        setIsAnonymous(false);
        await fetchReviews();
        onReviewAdded();
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Calculate rating distribution
  const ratingDist = Array.from({ length: 10 }, (_, i) => {
    const r = i + 1;
    return {
      rating: r,
      count: reviews.filter((rev) => rev.rating === r).length,
    };
  });
  const maxCount = Math.max(...ratingDist.map((d) => d.count), 1);

  if (!professional) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`ביקורות - ${professional.name}`}>
      {/* Rating distribution */}
      <div className="mb-6 bg-gray-50 rounded-xl p-4">
        <div className="flex items-center gap-4 mb-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600">
              {professional.averageRating.toFixed(1)}
            </div>
            <div className="text-xs text-gray-400">{professional.reviewsCount} ביקורות</div>
          </div>
          <div className="flex-1 space-y-1">
            {ratingDist.reverse().map((d) => (
              <div key={d.rating} className="flex items-center gap-2 text-xs">
                <span className="w-4 text-gray-500">{d.rating}</span>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-500 rounded-full transition-all"
                    style={{ width: `${(d.count / maxCount) * 100}%` }}
                  />
                </div>
                <span className="w-4 text-gray-400">{d.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews list */}
      <div className="space-y-4 mb-6">
        {loading ? (
          <div className="text-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto" />
          </div>
        ) : reviews.length === 0 ? (
          <p className="text-center text-gray-400 py-4">אין ביקורות עדיין</p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="border border-gray-100 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-sm font-bold text-primary-600">
                    {review.user.name?.charAt(0) || '?'}
                  </div>
                  <span className="font-medium text-gray-700 text-sm">
                    {review.user.name || 'משתמש/ת'}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="font-bold text-sm">{review.rating}</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm">{review.text}</p>
              <p className="text-xs text-gray-300 mt-2">
                {new Date(review.createdAt).toLocaleDateString('he-IL')}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Add review form */}
      <div className="border-t border-gray-100 pt-6">
        <h3 className="font-bold text-gray-800 mb-4">הוסף ביקורת</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              דירוג: <span className="font-bold text-primary-600">{rating}/10</span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={rating}
              onChange={(e) => setRating(parseInt(e.target.value))}
              className="w-full accent-primary-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>1</span>
              <span>5</span>
              <span>10</span>
            </div>
          </div>
          <Textarea
            label="טקסט הביקורת"
            required
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="שתפו את הניסיון שלכם..."
            rows={3}
          />
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-600">ביקורת אנונימית</span>
          </label>
          <Button type="submit" loading={submitting} className="w-full">
            שלח ביקורת
          </Button>
        </form>
      </div>
    </Modal>
  );
}
