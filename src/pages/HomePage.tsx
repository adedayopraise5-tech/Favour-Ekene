import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowRight, ChevronDown } from 'lucide-react';
import {
  STUDIO_CONFIG,
  SERVICES_DATA,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
} from '@/src/config/studioContent';
import { PageMeta } from '@/src/components/PageMeta';
import { HeroCanvas } from '@/src/components/HeroCanvas';
import { StudioImage } from '@/src/components/StudioImage';
import { ProjectModal } from '@/src/components/ProjectModal';

export function HomePage() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured);

  return (
    <>
      <PageMeta
        title="Fave.A.E — 3D Modeling, Animation & Visualization Studio"
        description="Creative 3D studio specializing in custom 3D modeling, sculpting, animation, product visualization, jewelry CAD design, and architectural rendering."
      />

      {/* Hero Section */}
      <section className="relative border-b border-white/[0.08] bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-6 pt-12 pb-16 lg:px-8 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Typographic Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="text-xs font-medium tracking-wider text-[#E87A3E]">
                {STUDIO_CONFIG.hero.kicker}
              </p>

              <h1
                className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                {STUDIO_CONFIG.hero.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                {STUDIO_CONFIG.hero.supportingText}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E87A3E] px-6 py-3.5 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#F28D56] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>{STUDIO_CONFIG.hero.primaryCta}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#121216] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/30 hover:bg-[#18181D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A3E]"
                >
                  <span>{STUDIO_CONFIG.hero.secondaryCta}</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Interactive 3D Viewport */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <HeroCanvas />
            </motion.div>
          </div>

          {/* Subtle Scroll Indicator & Discipline Strip */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>3D Modeling</span>
              <span aria-hidden="true">·</span>
              <span>Cinematic Animation</span>
              <span aria-hidden="true">·</span>
              <span>Product Visualization</span>
              <span aria-hidden="true">·</span>
              <span>Jewelry CAD</span>
              <span aria-hidden="true">·</span>
              <span>Architectural Rendering</span>
            </div>

            <a
              href="#studio-intro"
              className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors hover:text-white"
            >
              <span>Scroll to explore</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Studio Introduction */}
      <section id="studio-intro" className="border-b border-white/[0.08] bg-[#0C0C0F]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-[#E87A3E]">
                {STUDIO_CONFIG.intro.eyebrow}
              </p>
              <h2
                className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {STUDIO_CONFIG.intro.headline}
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-lg leading-relaxed text-[#D4D4D8] sm:text-xl sm:leading-relaxed">
                {STUDIO_CONFIG.intro.body}
              </p>
              <div>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#E87A3E] transition-colors hover:text-[#F28D56]"
                >
                  <span>{STUDIO_CONFIG.intro.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview — Asymmetric Editorial Grid */}
      <section className="border-b border-white/[0.08] bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#E87A3E]">
                Capabilities
              </p>
              <h2
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Five Core 3D Disciplines
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#E4E4E7] transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              <span>View detailed specifications</span>
              <ArrowUpRight className="w-4 h-4 text-[#E87A3E]" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
            {SERVICES_DATA.map((service, index) => {
              const spanClass =
                index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              const aspectClass =
                index < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]';

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={spanClass}
                >
                  <Link
                    to={`/services#${service.id}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121216] transition-colors duration-200 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A3E]"
                  >
                    <StudioImage
                      src={service.image}
                      alt={service.imageAlt}
                      containerClassName={`${aspectClass} w-full overflow-hidden bg-[#0C0C0F]`}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      fallbackTitle={service.title}
                    />
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-mono text-xs tabular-nums text-[#E87A3E]">
                            {service.number}
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="mt-3 font-display text-xl font-semibold text-white">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                          {service.summary}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Portfolio — Art Director Asymmetric Showcase */}
      <section className="border-b border-white/[0.08] bg-[#0C0C0F]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#E87A3E]">
                Selected Works · Sample Studio Showcases
              </p>
              <h2
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Featured 3D Studies
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#E4E4E7] transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              <span>Explore full portfolio</span>
              <ArrowUpRight className="w-4 h-4 text-[#E87A3E]" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {featuredProjects.map((project, idx) => {
              const colSpan =
                idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              const aspect =
                idx === 0 || idx === 3 ? 'aspect-[16/10]' : 'aspect-[4/3]';

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={colSpan}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121216] text-left transition-colors duration-200 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A3E]"
                  >
                    <StudioImage
                      src={project.thumbnail}
                      alt={project.thumbnailAlt}
                      containerClassName={`${aspect} w-full overflow-hidden bg-[#09090B]`}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      fallbackTitle={project.title}
                    />
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                          <span className="text-[#E87A3E] font-medium">
                            {project.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.sampleNotice}</span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-semibold text-white group-hover:text-[#F4F4F5]">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                          {project.shortDescription}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#E4E4E7] group-hover:text-[#E87A3E] transition-colors">
                        <span>Inspect Project Breakdown</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-b border-white/[0.08] bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#E87A3E]">
              {STUDIO_CONFIG.whyChooseUs.eyebrow}
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {STUDIO_CONFIG.whyChooseUs.headline}
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-white/[0.08] pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_CONFIG.whyChooseUs.strengths.map((item, idx) => (
              <div key={item.title} className="space-y-2.5">
                <span className="font-mono text-xs tabular-nums text-[#71717A]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="border-b border-white/[0.08] bg-[#0C0C0F]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#E87A3E]">
              {STUDIO_CONFIG.workflow.eyebrow}
            </p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {STUDIO_CONFIG.workflow.headline}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STUDIO_CONFIG.workflow.steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-white/[0.08] bg-[#121216] p-7"
              >
                <span className="font-mono text-2xl font-medium tabular-nums text-[#E87A3E]">
                  {step.number}
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#141419] via-[#101014] to-[#1A1310] p-10 sm:p-14 lg:p-20">
            <div className="max-w-2xl">
              <h2
                className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {STUDIO_CONFIG.homeFinalCta.headline}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
                {STUDIO_CONFIG.homeFinalCta.supportingText}
              </p>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E87A3E] px-7 py-4 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#F28D56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>{STUDIO_CONFIG.homeFinalCta.buttonLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
