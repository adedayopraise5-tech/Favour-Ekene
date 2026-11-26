import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowUpRight, Check } from 'lucide-react';
import { PortfolioProject } from '@/src/config/studioContent';
import { StudioImage } from './StudioImage';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeImage = project.gallery[activeIndex] || project.gallery[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/10 bg-[#101014] text-[#F4F4F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#101014]/95 px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
            <span className="text-[#E87A3E] font-medium">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.sampleNotice}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project presentation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#18181D] text-white transition-colors hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A3E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 lg:p-10 space-y-8">
          {/* Primary Image Viewer */}
          <div className="space-y-3">
            <StudioImage
              src={activeImage.url}
              alt={activeImage.alt}
              containerClassName="aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B]"
              loading="eager"
              fallbackTitle={project.title}
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#A1A1AA]">{activeImage.caption}</p>
              {project.gallery.length > 1 && (
                <div className="flex items-center gap-2">
                  {project.gallery.map((img, idx) => (
                    <button
                      key={img.url + idx}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative h-12 w-20 overflow-hidden rounded-md border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A3E] ${
                        idx === activeIndex
                          ? 'border-[#E87A3E] opacity-100'
                          : 'border-white/10 opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={`View ${idx + 1}: ${img.caption}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Title & Summary */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#D4D4D8]">
                  {project.fullDescription}
                </p>
              </div>

              <div className="space-y-4 border-t border-white/[0.08] pt-6">
                <div>
                  <h3 className="text-sm font-semibold text-white">Project Objective</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.objective}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Creative Process</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.creativeProcess}
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Breakdown */}
            <div className="lg:col-span-5 space-y-6 rounded-xl border border-white/[0.08] bg-[#141419] p-6">
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-[#A1A1AA]">
                  Tools &amp; Pipeline
                </h3>
                <p className="mt-2 text-sm text-white">
                  {project.toolsUsed.join(' · ')}
                </p>
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <h3 className="text-xs font-semibold tracking-wider text-[#A1A1AA]">
                  Project Deliverables
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#D4D4D8]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E87A3E]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <Link
                  to={`/contact?service=${encodeURIComponent(project.category)}`}
                  onClick={onClose}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E87A3E] px-5 py-3 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#F28D56]"
                >
                  <span>Request a Similar Project</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
