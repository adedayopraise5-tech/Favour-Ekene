import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES_DATA, STUDIO_CONFIG } from '@/src/config/studioContent';
import { PageMeta } from '@/src/components/PageMeta';
import { StudioImage } from '@/src/components/StudioImage';

export function ServicesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''));
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }, [hash]);

  return (
    <>
      <PageMeta
        title="3D Services — Modeling, Animation, Product, Jewelry & Architecture | Fave.A.E"
        description="Explore Fave.A.E studio services: custom 3D modeling, 3D printable assets, cinematic animation, product visualization, jewelry CAD design, and architectural rendering."
      />

      {/* Services Header */}
      <section className="border-b border-white/[0.08] bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-14 lg:px-8 lg:pt-24 lg:pb-18">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-wider text-[#E87A3E]">
              Studio Capabilities
            </p>
            <h1
              className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Specialized 3D Production Across Five Core Disciplines.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Every project begins with technical clarity—understanding whether your final asset belongs inside a real-time game engine, on a 3D print build plate, in a 4K commercial sequence, or at a luxury retail launch.
            </p>
          </motion.div>

          {/* Quick Discipline Jump Links */}
          <nav
            aria-label="Service Categories"
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            {SERVICES_DATA.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#121216] px-4 py-2 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#E87A3E]/60 hover:text-white whitespace-nowrap shrink-0"
              >
                <span className="font-mono tabular-nums text-[#E87A3E]">
                  {service.number}
                </span>
                <span>{service.shortTitle}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Detailed 5 Service Sections */}
      <div className="divide-y divide-white/[0.08]">
        {SERVICES_DATA.map((service, index) => {
          const isReversed = index % 2 === 1;

          return (
            <section
              key={service.id}
              id={service.id}
              className={index % 2 === 0 ? 'bg-[#0C0C0F]' : 'bg-[#09090B]'}
            >
              <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
                  {/* Visual Column */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}
                  >
                    <div className="sticky top-24 space-y-6">
                      <StudioImage
                        src={service.image}
                        alt={service.imageAlt}
                        containerClassName="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121216]"
                        fallbackTitle={service.title}
                      />

                      {/* Expected Deliverables Box */}
                      <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-6">
                        <h3 className="text-xs font-semibold tracking-wider text-[#E87A3E]">
                          Typical Deliverables
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                          {service.deliverables.map((item) => (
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
                    </div>
                  </motion.div>

                  {/* Editorial Detail Column */}
                  <div className={`lg:col-span-7 space-y-8 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div>
                      <span className="font-mono text-sm tabular-nums text-[#E87A3E]">
                        Service {service.number}
                      </span>
                      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                        {service.title}
                      </h2>
                    </div>

                    <div className="space-y-4 text-base leading-relaxed text-[#D4D4D8]">
                      {service.description.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>

                    {/* Problem Solved & Ideal Fit */}
                    <div className="grid grid-cols-1 gap-6 border-y border-white/[0.08] py-6 sm:grid-cols-2">
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          Value &amp; Problem Solved
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                          {service.problemSolved}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          Ideal Applications
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                          {service.idealFor}
                        </p>
                      </div>
                    </div>

                    {/* Areas of Expertise */}
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Areas of Expertise
                      </h3>
                      <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                        {service.expertise.map((skill) => (
                          <li
                            key={skill}
                            className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                          >
                            <span
                              className="mt-2 h-1 w-1 rounded-full bg-[#E87A3E] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.slug)}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#E87A3E] px-6 py-3.5 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#F28D56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Services Closing Section */}
      <section className="border-t border-white/[0.08] bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center lg:px-8 lg:py-28">
          <h2
            className="mx-auto max-w-3xl font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            {STUDIO_CONFIG.servicesClosingCta.headline}
          </h2>
          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#E87A3E] px-7 py-4 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#F28D56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{STUDIO_CONFIG.servicesClosingCta.buttonLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
