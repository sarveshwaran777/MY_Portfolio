import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Cpu,
  Radio,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { EditorialFigure } from '../components/EditorialFigure';
import { EditorialReveal } from '../components/EditorialMotion';
import { ProjectSchematic } from '../components/ProjectSchematic';
import { QuadcopterTwinCanvas } from '../components/QuadcopterTwinCanvas';

const PIPELINE_DETAILS: Record<string, string> = {
  'Drone Hardware':
    'F450 quadcopter airframe carrying four BLDC motors, four ESCs, APM flight controller, and 915MHz telemetry radio.',
  'HAL (MAVLink / Serial)':
    'Hardware Abstraction Layer normalizing APM MAVLink, ESP32 DAQ, and Arduino serial streams with strict no-synthetic-fill provenance.',
  Validator:
    'Bounds & spike validation guarding incoming telemetry frames before physics baseline calculations.',
  'Physics & Residual Engine':
    'Computes real-time residuals r = y_actual − y_expected against electro-mechanical and lumped thermal ODE models.',
  '27-Feature AI + Safety Guard':
    'Rolling 27-feature pipeline feeding Isolation Forest, 4-class Random Forest, Quantile RUL, and non-bypassable safety interlocks.',
  '10Hz WS + 3D Twin UI':
    'FastAPI WebSocket hub streaming FullSystemState at 10Hz into the 15-module React + Three.js F450 Digital Twin workspace.',
};

const SEVEN_CHECK_STAGES = [
  '01. Sequence Continuity Check',
  '02. Timestamp Chronology Verification',
  '03. Carrier Transition Legitimacy',
  '04. Hub Location Consistency',
  '05. Terminal State Guardrail',
  '06. Duplicate Event Suppression',
  '07. Anomaly & Exception Flagging',
];

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;
  const [activePipelineStep, setActivePipelineStep] = useState<string>(
    'Physics & Residual Engine',
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-[1260px] px-5 py-24 sm:px-8">
        <div className="rounded-[32px] border border-[#171717]/10 bg-[#EFE9DD] p-8 sm:p-12">
          <span className="blueprint-label">404 — Case Study Not Found</span>
          <h1 className="mt-4 font-display text-4xl font-bold text-[#171717] sm:text-5xl">
            Project record unavailable.
          </h1>
          <p className="mt-4 max-w-lg text-base text-[#5A5D66]">
            The requested case study slug does not match an active entry in the portfolio archive.
          </p>
          <Link
            to="/work"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-semibold text-white hover:bg-[#790B13]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Project Archive</span>
          </Link>
        </div>
      </main>
    );
  }

  const prevProject =
    projectIndex > 0 ? PROJECTS[projectIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : PROJECTS[0];

  return (
    <main className="mx-auto max-w-[1260px] bg-[#FAF6EE] px-4 pt-4 pb-14 sm:px-8 sm:pt-8 sm:pb-20">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171717]/10 pb-4 sm:gap-4 sm:pb-5">
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 rounded-full bg-[#EFE9DD] px-4 py-2 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#790B13] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3 font-mono text-xs uppercase text-[#5A5D66]">
          <span>Case Study {project.number}</span>
          <span>/</span>
          <span className="font-semibold text-[#171717]">{project.category}</span>
        </div>
      </div>

      {/* Masthead */}
      <header className="mt-6 grid grid-cols-1 gap-6 sm:mt-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EFE9DD] px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#790B13]" />
            <span className="font-mono text-xs font-medium uppercase text-[#171717]">
              {project.statusLabel}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#171717] sm:mt-5 sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-2.5 text-lg font-medium text-[#5A5D66] sm:mt-3 sm:text-2xl">
            {project.subtitle}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#171717] sm:text-lg">
            {project.shortDescription}
          </p>
          {project.repoUrl && (
            <div className="mt-6">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#790B13] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#171717]"
              >
                <span>Open Repository ({project.repoLabel ?? 'GitHub'})</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>

        <aside className="flex flex-col justify-between gap-6 rounded-[28px] border border-[#171717]/10 bg-[#EFE9DD] p-6 lg:col-span-4">
          {project.role && (
            <div>
              <span className="blueprint-label">My Role</span>
              <p className="mt-2 text-sm leading-relaxed text-[#171717]">
                {project.role}
              </p>
            </div>
          )}

          <div>
            <span className="blueprint-label">Proof &amp; Development Scope</span>
            <p className="mt-2 text-sm leading-relaxed text-[#5A5D66]">
              {project.statusNote}
            </p>
          </div>

          <div>
            <span className="blueprint-label">Technologies</span>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[#FCF9F4] px-3 py-1 font-mono text-xs text-[#171717]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </header>

      {/* Primary Visual Plate */}
      <EditorialReveal className="mt-12">
        <EditorialFigure
          asset={project.coverAsset}
          aspectClass="aspect-[16/9]"
          objectFitClass={
            project.coverAsset.isPlaceholder ? 'object-cover' : 'object-contain'
          }
          hideBadgeOnRealAsset
          priority
        />
      </EditorialReveal>

      {/* Secondary Screenshots for non-flagship multi-plate projects */}
      {!project.isFlagship &&
        project.galleryAssets &&
        project.galleryAssets.length > 1 && (
          <EditorialReveal className="mt-10 border-t border-[#171717]/10 pt-8">
            <span className="blueprint-label">Additional Interface Plate</span>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.galleryAssets.slice(1).map((asset) => (
                <EditorialFigure
                  key={asset.id}
                  asset={asset}
                  aspectClass="aspect-[16/9]"
                  objectFitClass={
                    asset.isPlaceholder ? 'object-cover' : 'object-contain'
                  }
                  hideBadgeOnRealAsset
                />
              ))}
            </div>
          </EditorialReveal>
        )}

      {/* Shared Component Distinction Banner */}
      {project.sharedComponentNote && (
        <div className="mt-10 rounded-[24px] border-l-4 border-[#790B13] bg-[#EFE9DD] p-6">
          <span className="blueprint-label">Scope &amp; Distinction Note</span>
          <p className="mt-2 text-base leading-relaxed text-[#171717]">
            {project.sharedComponentNote}
          </p>
        </div>
      )}

      {/* System Line Schematic */}
      <div className="mt-10 rounded-[28px] bg-[#171717] p-6 text-white">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-xs uppercase text-[#B5B7BF]">
            System Line Schematic // {project.number}
          </span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#E06D76]" aria-hidden="true" />
        </div>
        <ProjectSchematic kind={project.schematicKind} />
      </div>

      {/* Problem / Solution / Contribution Spread */}
      <section className="mt-14 grid grid-cols-1 gap-8 border-t border-[#171717]/10 pt-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="blueprint-label">01 — Problem Statement</span>
          <p className="mt-3 font-display text-2xl font-bold leading-snug text-[#171717] sm:text-3xl">
            {project.problem}
          </p>
          {project.solution && (
            <div className="mt-6 border-t border-[#171717]/10 pt-5">
              <span className="blueprint-label">Architectural Direction</span>
              <p className="mt-2 text-base leading-relaxed text-[#5A5D66]">
                {project.solution}
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 lg:border-l lg:border-[#171717]/10 lg:pl-10">
          <span className="blueprint-label">02 — Engineering &amp; Product Contribution</span>
          <ul className="mt-4 space-y-4">
            {project.contribution.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 border-b border-[#171717]/10 pb-4 last:border-b-0"
              >
                <span className="font-mono text-xs font-semibold text-[#790B13]">
                  0{idx + 1}
                </span>
                <p className="text-base leading-relaxed text-[#171717]">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FLAGSHIP SECTION: FalconZ Aero-Twin Deep Dive */}
      {project.isFlagship && (
        <div className="mt-16 space-y-16 border-t border-[#171717]/10 pt-14">
          {/* Interactive 3D Digital Twin */}
          <EditorialReveal>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="blueprint-label">03 — Interactive Digital Twin</span>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#171717] sm:text-4xl">
                  3D Quadcopter State &amp; Propulsion Workspace
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#5A5D66]">
                Interactive Three.js spatial model demonstrating the FalconZ dashboard
                direction. Telemetry states below are simulated until live hardware
                verification completes.
              </p>
            </div>
            <QuadcopterTwinCanvas />
          </EditorialReveal>

          {/* Data Pipeline Interactive Architecture */}
          {project.dataPipeline && (
            <EditorialReveal className="rounded-[30px] border border-[#171717]/10 bg-[#EFE9DD] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="blueprint-label">04 — System Architecture Diagram</span>
                  <h2 className="mt-2 font-display text-3xl font-bold text-[#171717]">
                    End-to-End MAVLink Telemetry Pipeline
                  </h2>
                </div>
                <span className="font-mono text-xs uppercase text-[#5A5D66]">
                  Select any node to inspect stage
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {project.dataPipeline.map((node, index) => {
                  const active = activePipelineStep === node;
                  return (
                    <button
                      key={node}
                      type="button"
                      onClick={() => setActivePipelineStep(node)}
                      className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-[#790B13] bg-[#171717] text-white'
                          : 'border-[#171717]/10 bg-[#FCF9F4] text-[#171717] hover:border-[#790B13]'
                      }`}
                    >
                      <span
                        className={`block font-mono text-xs ${
                          active ? 'text-[#E06D76]' : 'text-[#5A5D66]'
                        }`}
                      >
                        STAGE 0{index + 1}
                      </span>
                      <span className="mt-1.5 block text-sm font-semibold">
                        {node}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 border-t border-[#171717]/10 pt-4 text-base text-[#171717]">
                <span className="font-mono text-xs font-semibold uppercase text-[#790B13]">
                  {activePipelineStep}:{' '}
                </span>
                <span>{PIPELINE_DETAILS[activePipelineStep]}</span>
              </div>
            </EditorialReveal>
          )}

          {/* Hardware + Telemetry + Dashboard Vision */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {project.hardware && (
              <div className="rounded-[28px] border border-[#171717]/10 bg-[#EFE9DD] p-6">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[#790B13]" />
                  <span className="blueprint-label">Hardware Stack</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#171717]">
                  {project.hardware.map((hw) => (
                    <li key={hw} className="border-b border-[#171717]/10 pb-2 last:border-b-0">
                      {hw}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.telemetryParameters && (
              <div className="rounded-[28px] border border-[#171717]/10 bg-[#EFE9DD] p-6">
                <div className="flex items-center gap-2">
                  <Radio className="h-4 w-4 text-[#790B13]" />
                  <span className="blueprint-label">Designed Telemetry Parameters</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.telemetryParameters.map((param) => (
                    <span
                      key={param}
                      className="rounded-full bg-[#FCF9F4] px-3 py-1 font-mono text-xs text-[#171717]"
                    >
                      {param}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.dashboardVision && (
              <div className="rounded-[28px] border border-[#171717]/10 bg-[#EFE9DD] p-6">
                <span className="blueprint-label">Dashboard &amp; AI Direction</span>
                <ul className="mt-4 space-y-2 text-sm text-[#171717]">
                  {project.dashboardVision.map((vision) => (
                    <li key={vision} className="flex items-start gap-2.5">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#790B13]" />
                      <span>{vision}</span>
                    </li>
                  ))}
                </ul>
                {project.aiDirection && (
                  <p className="mt-4 border-t border-[#171717]/10 pt-3 text-xs leading-relaxed text-[#5A5D66]">
                    {project.aiDirection}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Truthful Development Status Ledger */}
          {project.milestoneChecklist && (
            <EditorialReveal className="rounded-[30px] border border-[#171717]/10 bg-[#EFE9DD] p-6 sm:p-8">
              <span className="blueprint-label">05 — Truthful Development Status Ledger</span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#171717]">
                Verified vs. In-Progress vs. Planned Capabilities
              </h2>
              <div className="mt-6 divide-y divide-[#171717]/10">
                {project.milestoneChecklist.map((m) => (
                  <div
                    key={m.label}
                    className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="flex items-center gap-2.5 sm:col-span-4">
                      {m.state === 'Assembled' ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#790B13]" />
                      ) : m.state === 'In Progress' ? (
                        <Clock className="h-4 w-4 shrink-0 text-[#171717]" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 shrink-0 text-[#5A5D66]" />
                      )}
                      <span className="text-sm font-semibold text-[#171717]">
                        {m.label}
                      </span>
                    </div>
                    <div className="sm:col-span-2">
                      <span
                        className={`inline-block rounded-full px-3 py-1 font-mono text-xs font-semibold uppercase ${
                          m.state === 'Assembled'
                            ? 'bg-[#790B13] text-white'
                            : 'bg-[#FCF9F4] text-[#171717]'
                        }`}
                      >
                        {m.state}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#5A5D66] sm:col-span-6">
                      {m.detail}
                    </p>
                  </div>
                ))}
              </div>
            </EditorialReveal>
          )}

          {/* Engineering Challenge & Lessons Learned */}
          {project.engineeringChallenge && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-[28px] border-l-4 border-[#790B13] bg-[#EFE9DD] p-6 sm:p-8 lg:col-span-6">
                <span className="blueprint-label">06 — Engineering Challenge</span>
                <p className="mt-3 font-display text-2xl font-bold leading-snug text-[#171717]">
                  &ldquo;{project.engineeringChallenge}&rdquo;
                </p>
              </div>
              {project.lessonsLearned && (
                <div className="rounded-[28px] border border-[#171717]/10 bg-[#EFE9DD] p-6 sm:p-8 lg:col-span-6">
                  <span className="blueprint-label">Lessons Learned</span>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#5A5D66]">
                    {project.lessonsLearned.map((lesson, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="font-mono text-xs font-semibold text-[#790B13]">
                          0{idx + 1}
                        </span>
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Additional Gallery Plates */}
          {project.galleryAssets && project.galleryAssets.length > 1 && (
            <div>
              <span className="blueprint-label">07 — Hardware &amp; Workspace Plates</span>
              <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-2">
                {project.galleryAssets.slice(1).map((asset) => (
                  <EditorialFigure key={asset.id} asset={asset} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modules / Feature Architecture */}
      {project.features && (
        <section className="mt-14 border-t border-[#171717]/10 pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <span className="blueprint-label">03 — Platform &amp; Feature Modules</span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#171717]">
                Core Modules
              </h2>
            </div>
            {project.plannedIntegrations && (
              <span className="rounded-full bg-[#790B13] px-4 py-1 font-mono text-xs font-semibold uppercase text-white">
                {project.plannedIntegrations.join(' · ')}
              </span>
            )}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {project.features.map((feat, idx) => (
              <div
                key={feat}
                className="rounded-[24px] border border-[#171717]/10 bg-[#EFE9DD] p-5"
              >
                <span className="font-mono text-xs text-[#5A5D66]">
                  MODULE 0{idx + 1}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#171717]">
                  {feat}
                </h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* StatusGuard 7-Check Pipeline */}
      {project.id === 'statusguard' && (
        <section className="mt-14 border-t border-[#171717]/10 pt-10">
          <span className="blueprint-label">03 — Validation Pipeline Concept</span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#171717]">
            Seven-Check Shipment Status Validation Blueprint
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#5A5D66]">
            Concept and workflow blueprint designed to intercept contradictory or premature
            delivery status transitions before customer notifications fire.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SEVEN_CHECK_STAGES.map((stage) => (
              <div
                key={stage}
                className="rounded-2xl border border-[#171717]/10 bg-[#EFE9DD] p-4 font-mono text-xs font-medium text-[#171717]"
              >
                {stage}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Case Study Pagination */}
      <nav
        aria-label="Adjacent case studies"
        className="mt-20 grid grid-cols-1 gap-4 border-t border-[#171717]/10 pt-8 sm:grid-cols-2"
      >
        <Link
          to={`/work/${prevProject.slug}`}
          className="group flex flex-col rounded-[26px] border border-[#171717]/10 bg-[#EFE9DD] p-6 transition-colors hover:border-[#790B13]"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[#5A5D66]">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Previous Project · {prevProject.number}
          </span>
          <span className="mt-2 font-display text-2xl font-bold text-[#171717] sm:text-3xl">
            {prevProject.title}
          </span>
        </Link>

        <Link
          to={`/work/${nextProject.slug}`}
          className="group flex flex-col items-end rounded-[26px] border border-[#171717]/10 bg-[#EFE9DD] p-6 text-right transition-colors hover:border-[#790B13]"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[#5A5D66]">
            Next Project · {nextProject.number}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
          <span className="mt-2 font-display text-2xl font-bold text-[#171717] sm:text-3xl">
            {nextProject.title}
          </span>
        </Link>
      </nav>
    </main>
  );
}
