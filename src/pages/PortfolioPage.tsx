import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '@/src/config/studioContent';
import { PageMeta } from '@/src/components/PageMeta';
import { StudioImage } from '@/src/components/StudioImage';
import { ProjectModal } from '@/src/components/ProjectModal';

export function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All Projects');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Projects') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <PageMeta
        title="3D Portfolio & Sample Showcase | Fave.A.E"
        description="Explore Fave.A.E sample studio studies across 3D modeling, kinetic animation, product visualization, jewelry CAD design, and architectural rendering."
      />

      {/* Portfolio Header & Category Filter */}
      <section className="border-b border-white/[0.08] bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-8 lg:pt-24 lg:pb-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#E87A3E]">
                Curated Gallery · Sample Showcase Studies
              </p>
              <h1
                className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Visual Craft Across Modeling, Motion &amp; Space.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                The studies below represent sample studio showcase pieces illustrating our geometry standards, material calibration, and lighting direction. Each entry is modularly structured for seamless replacement with bespoke client commissions.
              </p>
            </div>

            <p className="text-xs text-[#71717A] tabular-nums shrink-0">
              Showing {filteredProjects.length} of {PORTFOLIO_PROJECTS.length} studies
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter portfolio by 3D discipline"
            className="mt-10 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#121216] p-1.5 w-fit"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A3E] ${
                    isActive
                      ? 'bg-[#E87A3E] text-[#09090B]'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Grid */}
      <section className="bg-[#0C0C0F] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const isWide =
                  activeCategory === 'All Projects'
                    ? project.layoutSize === 'wide'
                    : index % 3 === 0;
                const colClass = isWide ? 'lg:col-span-7' : 'lg:col-span-5';
                const aspectClass = isWide ? 'aspect-[16/10]' : 'aspect-[4/3]';

                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className={colClass}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121216] text-left transition-colors duration-200 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A3E]"
                    >
                      <StudioImage
                        src={project.thumbnail}
                        alt={project.thumbnailAlt}
                        containerClassName={`${aspectClass} w-full overflow-hidden bg-[#09090B]`}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        fallbackTitle={project.title}
                      />

                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                            <span className="font-medium text-[#E87A3E]">
                              {project.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{project.year}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.sampleNotice}</span>
                          </div>

                          <h2 className="mt-2.5 font-display text-xl font-semibold text-white sm:text-2xl">
                            {project.title}
                          </h2>
                          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                            {project.shortDescription}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs">
                          <span className="text-[#71717A] truncate pr-4">
                            {project.toolsUsed.slice(0, 3).join(' · ')}
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium text-[#E4E4E7] group-hover:text-[#E87A3E] whitespace-nowrap shrink-0 transition-colors">
                            <span>View Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
