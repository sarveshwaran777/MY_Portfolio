import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectData } from '../data/portfolio';
import { CornerNotchButton } from '../components/CornerNotchButton';
import { EditorialReveal } from '../components/EditorialMotion';

function getPreviewFeatures(project: ProjectData): string[] {
  if (project.features && project.features.length > 0) {
    return project.features;
  }
  if (project.dashboardVision && project.dashboardVision.length > 0) {
    return project.dashboardVision.slice(0, 4);
  }
  return project.technologies.slice(0, 4);
}

export function WorkIndexPage() {
  const [selectedTech, setSelectedTech] = useState<string>('ALL');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const topTags = ['ALL', 'Python', 'React', 'FastAPI', 'Three.js', 'MAVLink'];

  const visibleProjects =
    selectedTech === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) =>
          p.technologies.some((t) =>
            t.toLowerCase().includes(selectedTech.toLowerCase()),
          ),
        );

  return (
    <main className="min-h-screen bg-[#FAF6EE] pt-4 pb-16 text-[#171717] sm:pt-8 sm:pb-20">
      {/* Dark Rounded Archive Header */}
      <div className="mx-2 rounded-[26px] bg-[#171717] px-4 py-8 text-white sm:mx-4 sm:rounded-[44px] sm:px-10 sm:py-12 lg:px-14">
        <div className="mx-auto max-w-[1260px]">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#790B13]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-5 flex flex-col justify-between gap-4 sm:mt-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#E06D76]">
                Complete Project Archive
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-5xl">
                Selected <span className="text-[#E06D76]">Projects</span> (01–04)
              </h1>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#B5B7BF] sm:text-base">
              Preview, description, and features upfront — open any entry for its full
              case study, schematic, visual plates, and technical breakdown.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {topTags.map((tag) => {
              const active = selectedTech === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTech(tag)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#790B13] text-white'
                      : 'bg-white/10 text-[#B5B7BF] hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Rounded Project Cards */}
      <div className="mx-auto mt-8 max-w-[1260px] space-y-5 px-4 sm:mt-10 sm:space-y-6 sm:px-8">
        {visibleProjects.map((project, idx) => {
          const hasRealPreview = !project.coverAsset.isPlaceholder;
          const previewFeatures = getPreviewFeatures(project);

          return (
            <EditorialReveal
              key={project.id}
              delay={0.03 * idx}
              className="rounded-[24px] border border-[#171717]/10 bg-[#EFE9DD] p-4 transition-colors hover:border-[#790B13] sm:rounded-[30px] sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                {hasRealPreview ? (
                  <div className="lg:col-span-4">
                    <Link
                      to={`/work/${project.slug}`}
                      aria-label={`Open full case study for ${project.title}`}
                      className="group relative block overflow-hidden rounded-[24px] bg-white shadow-sm"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={project.coverAsset.src}
                          alt={project.coverAsset.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <CornerNotchButton
                        notchColor="#EFE9DD"
                        buttonClassName="bg-[#171717] text-white group-hover:bg-[#790B13]"
                        ariaLabel={`Open ${project.title}`}
                      />
                    </Link>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-white p-5 lg:col-span-4">
                    <span className="font-mono text-xs font-semibold text-[#790B13]">
                      {project.number}
                    </span>
                    <p className="mt-1 font-mono text-xs uppercase text-[#5A5D66]">
                      {project.category}
                    </p>
                    <p className="mt-2 font-mono text-xs font-semibold text-[#171717]">
                      [{project.statusLabel}]
                    </p>
                  </div>
                )}

                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#FAF6EE] px-3 py-1 font-mono text-xs font-semibold text-[#790B13]">
                      {project.number}
                    </span>
                    <span className="font-mono text-xs uppercase text-[#5A5D66]">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-[#5A5D66]">
                      · [{project.statusLabel}]
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-bold text-[#171717] sm:text-3xl">
                    <Link
                      to={`/work/${project.slug}`}
                      className="transition-colors hover:text-[#790B13]"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-[#5A5D66]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {previewFeatures.map((feat) => (
                      <span
                        key={feat}
                        className="rounded-full bg-[#FAF6EE] px-3 py-1 text-xs font-medium text-[#171717]"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#790B13] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#171717]"
                    >
                      <span>Open Full Case Study</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-[#FCF9F4] px-5 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#790B13] hover:text-[#790B13]"
                      >
                        <span>GitHub Repo</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </EditorialReveal>
          );
        })}
      </div>
    </main>
  );
}
