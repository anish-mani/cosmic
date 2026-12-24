import { useState } from 'react';
import { Orbit } from 'lucide-react';

interface SafeCosmicImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  objectPosition?: string;
  fallbackTitle?: string;
}

export function SafeCosmicImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  decoding = 'async',
  objectPosition = 'center center',
  fallbackTitle,
}: SafeCosmicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#090F25] via-[#050711] to-[#111834] text-[#A7B1C5] p-6 text-center"
      >
        <Orbit className="w-8 h-8 text-[#00D9FF]/60" aria-hidden="true" />
        {fallbackTitle && (
          <span className="font-display text-sm tracking-wider text-[#F5F7FF]/80">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      style={{ objectPosition }}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
