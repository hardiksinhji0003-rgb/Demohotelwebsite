import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { getFallbackImageUrl } from '../data/hotelData';

interface LuxuryImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function LuxuryImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
}: LuxuryImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] via-[#111A2E] to-[#060913] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="mb-3 h-8 w-8 text-[#D4AF6A]/70" strokeWidth={1.3} />
        <span className="font-serif text-lg tracking-wide text-[#F5F1E8]">
          {title || 'Hotel K Villa'}
        </span>
        <span className="mt-1 text-xs text-[#C9C3B8]">Sarkhej, Ahmedabad</span>
      </div>
    );
  }

  const isWebp = src.endsWith('.webp');
  const fallbackSrc = isWebp ? getFallbackImageUrl(src) : src;

  return (
    <picture className="block h-full w-full">
      {isWebp && <source srcSet={src} type="image/webp" />}
      <img
        src={fallbackSrc}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-300 ${
          isLoaded || loading === 'eager' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </picture>
  );
}
