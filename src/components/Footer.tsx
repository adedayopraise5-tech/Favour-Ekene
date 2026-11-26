import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  STUDIO_CONFIG,
  SERVICES_DATA,
  CONTACT_CHANNELS,
} from '@/src/config/studioContent';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090B] text-[#A1A1AA]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Studio Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-[#E87A3E] shrink-0"
              >
                <polygon
                  points="12,2 21,7 21,17 12,22 3,17 3,7"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
                <path
                  d="M12 22V12M12 12L21 7M12 12L3 7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              <span className="font-display">{STUDIO_CONFIG.brand.name}</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              {STUDIO_CONFIG.brand.footerStatement}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-[#71717A]">
              {STUDIO_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-white">Navigation</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="transition-colors hover:text-white">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-white">Capabilities</h3>
            <ul className="space-y-3 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Channels */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-white">
              Direct Channels
            </h3>
            <ul className="space-y-3 text-sm">
              {CONTACT_CHANNELS.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.href}
                    target={channel.id === 'email' ? undefined : '_blank'}
                    rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <span className="text-[#E4E4E7]">{channel.label}</span>
                    <span className="text-[#71717A]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-xs text-[#71717A] truncate max-w-[180px]">
                      {channel.handle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>
            © {STUDIO_CONFIG.brand.copyrightYear} {STUDIO_CONFIG.brand.name}. All rights
            reserved.
          </p>
          <p>3D Modeling · Animation · Product · Jewelry · Architecture</p>
        </div>
      </div>
    </footer>
  );
}
