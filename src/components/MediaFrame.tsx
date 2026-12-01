import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  aspectRatio?: '16:9' | '4:3';
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
}

export function MediaFrame({
  src,
  fallbackSrc,
  alt,
  aspectRatio = '4:3',
  className = '',
  imgClassName = '',
  fallbackLabel,
}: MediaFrameProps) {
  const [useFallback, setUseFallback] = useState(false);
  const [hasError, setHasError] = useState(false);

  const aspectClass = aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[4/3]';
  const activeSrc = useFallback && fallbackSrc ? fallbackSrc : src;

  const handleImageError = () => {
    if (!useFallback && fallbackSrc && fallbackSrc !== src) {
      setUseFallback(true);
    } else {
      setHasError(true);
    }
  };

  if (hasError || !activeSrc) {
    return (
      <div
        className={`${aspectClass} w-full bg-gradient-to-br from-surface-container-low via-surface-container to-surface-container-high flex flex-col items-center justify-center gap-2 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-7 h-7 text-secondary opacity-70" aria-hidden="true" />
        <span className="font-display text-base font-semibold text-on-surface-variant">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-surface-container-low ${className}`}>
      <img
        src={activeSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={handleImageError}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
