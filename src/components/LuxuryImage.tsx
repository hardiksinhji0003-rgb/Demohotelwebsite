import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function LuxuryImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: LuxuryImageProps) {
  const [hasError, setHasError] = useState(false);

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

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
