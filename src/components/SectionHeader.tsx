import { EditorialReveal } from './EditorialMotion';

interface SectionHeaderProps {
  label: string;
  title: string;
  aside?: string;
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  label,
  title,
  aside,
  dark = false,
  className = '',
}: SectionHeaderProps) {
  return (
    <EditorialReveal
      className={`border-b pb-5 ${
        dark ? 'border-[#2D2D29]' : 'border-[#111111]/15'
      } ${className}`}
    >
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-[#790B13]" aria-hidden="true" />
            <span className={dark ? 'blueprint-label-dark' : 'blueprint-label'}>
              {label}
            </span>
          </div>
          <h2
            className={`mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl ${
              dark ? 'text-[#F4F2EC]' : 'text-[#111111]'
            }`}
          >
            {title}
          </h2>
        </div>

        {aside && (
          <div className="lg:col-span-5 lg:text-right">
            <p
              className={`text-base leading-snug ${
                dark ? 'text-[#B5B2A8]' : 'text-[#4A4943]'
              }`}
            >
              {aside}
            </p>
          </div>
        )}
      </div>
    </EditorialReveal>
  );
}
