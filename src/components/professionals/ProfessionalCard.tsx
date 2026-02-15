'use client';

import { Card } from '@/components/ui/Card';
import { generateWhatsAppUrl } from '@/lib/client-utils';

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

interface Props {
  professional: Professional;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenReviews: (professional: Professional) => void;
  onWhatsAppClick: (id: string) => void;
}

export function ProfessionalCard({
  professional,
  isFavorite,
  onToggleFavorite,
  onOpenReviews,
  onWhatsAppClick,
}: Props) {
  const whatsappUrl = generateWhatsAppUrl(professional.phone, professional.name);

  return (
    <Card className="overflow-hidden animate-fade-in">
      {/* Image */}
      <div className="h-40 bg-gradient-to-bl from-primary-100 to-primary-50 flex items-center justify-center relative">
        {professional.image ? (
          <img
            src={professional.image}
            alt={professional.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-primary-200 flex items-center justify-center">
            <span className="text-2xl font-bold text-primary-600">
              {professional.name.charAt(0)}
            </span>
          </div>
        )}
        {/* Favorite button */}
        <button
          onClick={() => onToggleFavorite(professional.id)}
          className="absolute top-3 left-3 p-2 bg-white/90 rounded-full shadow-sm hover:bg-white transition-colors"
        >
          <svg
            className={`w-5 h-5 transition-colors ${isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-400'}`}
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 mb-1">{professional.name}</h3>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <span className="bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full text-xs font-medium">
            {professional.professionType}
          </span>
          <span>{professional.area}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="font-bold text-gray-800">
              {professional.averageRating.toFixed(1)}
            </span>
          </div>
          <span className="text-xs text-gray-400">
            ({professional.reviewsCount} ביקורות)
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onWhatsAppClick(professional.id)}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-green-500 text-white rounded-lg py-2 px-3 text-sm font-medium hover:bg-green-600 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
          <button
            onClick={() => onOpenReviews(professional)}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-gray-100 text-gray-700 rounded-lg py-2 px-3 text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            ביקורות
          </button>
        </div>
      </div>
    </Card>
  );
}
