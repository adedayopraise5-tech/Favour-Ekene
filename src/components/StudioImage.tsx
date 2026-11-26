import { useState } from 'react';
import { Layers } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function StudioImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#121216]',
  loading = 'lazy',
  fallbackTitle,
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={containerClassName}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#141419] via-[#101014] to-[#1A1412] border border-white/10"
          role="img"
          aria-label={alt}
        >
          <Layers className="w-7 h-7 text-[#E87A3E] mb-3 opacity-80" strokeWidth={1.5} />
          <p className="text-sm font-medium text-[#E4E4E7] max-w-xs">
            {fallbackTitle || alt}
          </p>
        </div>
      )}
    </div>
  );
}
