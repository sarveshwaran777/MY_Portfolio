import { ArrowUpRight } from 'lucide-react';

interface CornerNotchButtonProps {
  /** Exact background color of the outer surface surrounding the notched card corner */
  notchColor: string;
  buttonClassName?: string;
  iconClassName?: string;
  compact?: boolean;
  ariaLabel: string;
}

/**
 * Concave bottom-right card notch with a circular directional CTA button,
 * matching the cut-out corner aesthetic across capability & showcase cards.
 */
export function CornerNotchButton({
  notchColor,
  buttonClassName = 'bg-[#171717] text-white group-hover:bg-[#790B13]',
  iconClassName,
  compact = false,
  ariaLabel,
}: CornerNotchButtonProps) {
  const filletSize = compact ? 'h-5 w-5' : 'h-6 w-6';
  const dockClass = compact
    ? 'rounded-tl-[28px] pt-2.5 pl-2.5'
    : 'rounded-tl-[34px] pt-3 pl-3';
  const btnSize = compact ? 'h-11 w-11' : 'h-14 w-14';
  const resolvedIcon = iconClassName ?? (compact ? 'h-5 w-5' : 'h-6 w-6');

  return (
    <div
      className={`pointer-events-none absolute right-0 bottom-0 z-10 ${dockClass}`}
      style={{ backgroundColor: notchColor }}
      aria-label={ariaLabel}
    >
      {/* Top-right concave fillet */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`pointer-events-none absolute right-0 bottom-full ${filletSize}`}
        fill={notchColor}
      >
        <path d="M 24 0 L 24 24 L 0 24 A 24 24 0 0 0 24 0 Z" />
      </svg>

      {/* Bottom-left concave fillet */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`pointer-events-none absolute right-full bottom-0 ${filletSize}`}
        fill={notchColor}
      >
        <path d="M 24 0 L 24 24 L 0 24 A 24 24 0 0 0 24 0 Z" />
      </svg>

      <span
        className={`flex ${btnSize} items-center justify-center rounded-full shadow-md transition-all duration-300 group-hover:scale-105 ${buttonClassName}`}
      >
        <ArrowUpRight
          className={`transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${resolvedIcon}`}
        />
      </span>
    </div>
  );
}
