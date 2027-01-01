import { useState } from 'react';
import type { AssetEntry } from '../config/assets';

interface EditorialFigureProps {
  asset: AssetEntry;
  aspectClass?: string;
  className?: string;
  showCaption?: boolean;
  priority?: boolean;
  zoomOnHover?: boolean;
  objectPositionClass?: string;
  objectFitClass?: 'object-cover' | 'object-contain';
  hideBadgeOnRealAsset?: boolean;
  darkSurface?: boolean;
}

export function EditorialFigure({
  asset,
  aspectClass = 'aspect-[16/10]',
  className = '',
  showCaption = true,
  priority = false,
  zoomOnHover = false,
  objectPositionClass = 'object-center',
  objectFitClass = 'object-cover',
  hideBadgeOnRealAsset = false,
  darkSurface = false,
}: EditorialFigureProps) {
  const [hasError, setHasError] = useState(false);
  const showPlateBadge = asset.isPlaceholder || !hideBadgeOnRealAsset;

  return (
    <figure className={`group flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-[22px] border ${
          darkSurface
            ? 'border-white/10 bg-[#171717]'
            : 'border-[#171717]/10 bg-[#EFE9DD]'
        } ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={asset.src}
            alt={asset.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setHasError(true)}
            className={`h-full w-full ${objectFitClass} ${objectPositionClass} transition-transform duration-500 ease-out ${
              zoomOnHover ? 'group-hover:scale-[1.02]' : ''
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-5 text-left">
            <span className={darkSurface ? 'blueprint-label-dark' : 'blueprint-label'}>
              {asset.plateCode}
            </span>
            <p
              className={`font-display text-xl font-semibold ${
                darkSurface ? 'text-white' : 'text-[#171717]'
              }`}
            >
              {asset.alt}
            </p>
            <span
              className={`font-mono text-xs ${
                darkSurface ? 'text-[#E06D76]' : 'text-[#790B13]'
              }`}
            >
              Replace at: {asset.recommendedFormat}
            </span>
          </div>
        )}

        {showPlateBadge && (
          <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-full border border-[#171717]/10 bg-[#FAF6EE]/95 px-3 py-1 shadow-sm backdrop-blur-sm">
            <span
              className={`h-2 w-2 rounded-full ${
                asset.isPlaceholder ? 'bg-[#790B13]' : 'bg-[#171717]'
              }`}
              aria-hidden="true"
            />
            <span className="font-mono text-xs uppercase text-[#171717]">
              {asset.plateCode}
            </span>
          </div>
        )}
      </div>

      {showCaption && (
        <figcaption
          className={`mt-2.5 text-sm leading-relaxed ${
            darkSurface ? 'text-[#B5B7BF]' : 'text-[#5A5D66]'
          }`}
        >
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}
