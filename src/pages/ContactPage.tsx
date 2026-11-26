import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Check,
  Mail,
  MessageSquare,
  AlertCircle,
  Info,
} from 'lucide-react';
import {
  STUDIO_CONFIG,
  CONTACT_CHANNELS,
  ContactChannel,
} from '@/src/config/studioContent';
import { PageMeta } from '@/src/components/PageMeta';

interface FormState {
  fullName: string;
  email: string;
  projectType: string;
  budgetRange: string;
  projectDetails: string;
  referenceLink: string;
  companyWebsite: string; // Honeypot spam trap
}

interface FormErrors {
  fullName?: string;
  email?: string;
  projectDetails?: string;
  referenceLink?: string;
}

function ChannelIcon({ id }: { id: ContactChannel['id'] }) {
  switch (id) {
    case 'fiverr':
      return (
        <span className="font-display text-sm font-bold tracking-tight text-[#1DBF73]">
          fi
        </span>
      );
    case 'upwork':
      return (
        <span className="font-display text-sm font-bold tracking-tight text-[#14A800]">
          Up
        </span>
      );
    case 'whatsapp':
      return <MessageSquare className="h-4 w-4 text-[#25D366]" aria-hidden="true" />;
    case 'email':
      return <Mail className="h-4 w-4 text-[#E87A3E]" aria-hidden="true" />;
    case 'telegram':
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[#38BDF8]"
        >
          <path
            d="M21 4L3 11.5L9.5 14L17.5 7.5L11.5 15.5L11 20L14.5 16.5L18.5 19.5L21 4Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service');

  const resolvedInitialType = STUDIO_CONFIG.contactPage.projectTypes.includes(
    initialService || '',
  )
    ? (initialService as string)
    : STUDIO_CONFIG.contactPage.projectTypes[0];

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    projectType: resolvedInitialType,
    budgetRange: STUDIO_CONFIG.contactPage.budgetRanges[0],
    projectDetails: '',
    referenceLink: '',
    companyWebsite: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (
      initialService &&
      STUDIO_CONFIG.contactPage.projectTypes.includes(initialService)
    ) {
      setForm((prev) => ({ ...prev, projectType: initialService }));
    }
  }, [initialService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.projectDetails.trim() || form.projectDetails.trim().length < 15) {
      nextErrors.projectDetails =
        'Please share at least a brief summary (15+ characters) of your project goals.';
    }
    if (form.referenceLink.trim()) {
      try {
        const parsed = new URL(form.referenceLink.trim());
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          nextErrors.referenceLink = 'Please enter a valid http:// or https:// URL.';
        }
      } catch {
        nextErrors.referenceLink =
          'Please enter a valid URL starting with https:// or leave blank.';
      }
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Silent honeypot check
    if (form.companyWebsite.trim() !== '') {
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedBrief(form);
    }, 350);
  };

  const formatBriefText = (data: FormState) => {
    return [
      `Name: ${data.fullName.trim()}`,
      `Email: ${data.email.trim()}`,
      `Project Type: ${data.projectType}`,
      `Budget Range: ${data.budgetRange}`,
      data.referenceLink.trim() ? `Reference Link: ${data.referenceLink.trim()}` : null,
      '',
      'Project Details:',
      data.projectDetails.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(formatBriefText(submittedBrief));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  return (
    <>
      <PageMeta
        title="Contact & Start a 3D Project | Fave.A.E"
        description="Start a 3D modeling, animation, product visualization, jewelry CAD, or architectural rendering project with Fave.A.E. Connect via project brief or direct studio channels."
      />

      {/* Contact Hero */}
      <section className="border-b border-white/[0.08] bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-14 lg:px-8 lg:pt-24 lg:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-wider text-[#E87A3E]">
              Project Inquiry
            </p>
            <h1
              className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {STUDIO_CONFIG.contactPage.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {STUDIO_CONFIG.contactPage.supportingText}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Split: Form + Direct Channels */}
      <section className="bg-[#0C0C0F] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Functional Project Brief Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-6 sm:p-10">
                <div className="mb-8 flex flex-col gap-2 border-b border-white/[0.08] pb-6">
                  <h2 className="font-display text-2xl font-semibold text-white">
                    {STUDIO_CONFIG.contactPage.directCta}
                  </h2>
                  <p className="text-sm text-[#A1A1AA]">
                    Complete the brief below to structure your scope, timeline, and reference links.
                  </p>
                </div>

                {!submittedBrief ? (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Honeypot field for basic spam mitigation */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="companyWebsite">Leave this field blank</label>
                      <input
                        id="companyWebsite"
                        name="companyWebsite"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.companyWebsite}
                        onChange={(e) =>
                          setForm({ ...form, companyWebsite: e.target.value })
                        }
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-medium text-[#E4E4E7]"
                        >
                          Full Name <span className="text-[#E87A3E]">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          placeholder="Alex Mercer"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm({ ...form, fullName: e.target.value });
                            if (errors.fullName)
                              setErrors({ ...errors, fullName: undefined });
                          }}
                          className="mt-2 w-full rounded-lg border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-[#52525B] transition-colors focus:border-[#E87A3E] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-[#E4E4E7]"
                        >
                          Email Address <span className="text-[#E87A3E]">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@company.com"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          className="mt-2 w-full rounded-lg border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-[#52525B] transition-colors focus:border-[#E87A3E] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="projectType"
                          className="block text-sm font-medium text-[#E4E4E7]"
                        >
                          Project Type
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          value={form.projectType}
                          onChange={(e) =>
                            setForm({ ...form, projectType: e.target.value })
                          }
                          className="mt-2 w-full rounded-lg border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-white transition-colors focus:border-[#E87A3E] focus:outline-none"
                        >
                          {STUDIO_CONFIG.contactPage.projectTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="budgetRange"
                          className="block text-sm font-medium text-[#E4E4E7]"
                        >
                          Budget Range <span className="text-xs text-[#71717A]">(optional)</span>
                        </label>
                        <select
                          id="budgetRange"
                          name="budgetRange"
                          value={form.budgetRange}
                          onChange={(e) =>
                            setForm({ ...form, budgetRange: e.target.value })
                          }
                          className="mt-2 w-full rounded-lg border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-white transition-colors focus:border-[#E87A3E] focus:outline-none"
                        >
                          {STUDIO_CONFIG.contactPage.budgetRanges.map((range) => (
                            <option key={range} value={range}>
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="referenceLink"
                        className="block text-sm font-medium text-[#E4E4E7]"
                      >
                        Reference Link <span className="text-xs text-[#71717A]">(optional — Google Drive, Figma, Pinterest, CAD)</span>
                      </label>
                      <input
                        id="referenceLink"
                        name="referenceLink"
                        type="url"
                        placeholder="https://drive.google.com/..."
                        value={form.referenceLink}
                        onChange={(e) => {
                          setForm({ ...form, referenceLink: e.target.value });
                          if (errors.referenceLink)
                            setErrors({ ...errors, referenceLink: undefined });
                        }}
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-[#52525B] transition-colors focus:border-[#E87A3E] focus:outline-none"
                      />
                      {errors.referenceLink && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.referenceLink}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="projectDetails"
                        className="block text-sm font-medium text-[#E4E4E7]"
                      >
                        Project Details <span className="text-[#E87A3E]">*</span>
                      </label>
                      <textarea
                        id="projectDetails"
                        name="projectDetails"
                        rows={5}
                        required
                        placeholder="Describe your concept, target deliverable format (e.g., STL, FBX, 4K render, animation), and desired timeline..."
                        value={form.projectDetails}
                        onChange={(e) => {
                          setForm({ ...form, projectDetails: e.target.value });
                          if (errors.projectDetails)
                            setErrors({ ...errors, projectDetails: undefined });
                        }}
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-[#52525B] transition-colors focus:border-[#E87A3E] focus:outline-none"
                      />
                      {errors.projectDetails && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.projectDetails}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex items-start gap-2.5 rounded-lg border border-white/[0.08] bg-[#09090B] p-3.5 text-xs text-[#A1A1AA]">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E87A3E]" />
                      <p>{STUDIO_CONFIG.contact.formEndpointNote}</p>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E87A3E] px-6 py-3.5 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#F28D56] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
                    >
                      <span>{isSubmitting ? 'Preparing Brief...' : 'Prepare Project Brief'}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>
                ) : (
                  /* Honest Demo / Preview State with working Email, WhatsApp & Clipboard Actions */
                  <div className="space-y-6">
                    <div className="rounded-xl border border-[#E87A3E]/40 bg-[#1A1412] p-5">
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#E87A3E]"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="font-display text-base font-semibold text-white">
                            Project Brief Validated (Demo Preview Mode)
                          </h3>
                          <p className="mt-1 text-sm text-[#D4D4D8]">
                            No server email backend is connected to this static preview yet, so your message has not been transmitted automatically. Use any direct dispatch option below to send your formatted brief immediately.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-[#09090B] p-5 text-sm text-[#D4D4D8] space-y-2">
                      <p>
                        <span className="text-[#71717A]">From:</span> {submittedBrief.fullName} ({submittedBrief.email})
                      </p>
                      <p>
                        <span className="text-[#71717A]">Discipline:</span> {submittedBrief.projectType}
                      </p>
                      <p>
                        <span className="text-[#71717A]">Budget:</span> {submittedBrief.budgetRange}
                      </p>
                      {submittedBrief.referenceLink && (
                        <p className="truncate">
                          <span className="text-[#71717A]">Reference:</span> {submittedBrief.referenceLink}
                        </p>
                      )}
                      <p className="pt-2 border-t border-white/[0.08] whitespace-pre-wrap text-[#A1A1AA]">
                        {submittedBrief.projectDetails}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${STUDIO_CONFIG.contact.email}?subject=${encodeURIComponent(
                          `[${submittedBrief.projectType}] Project Brief from ${submittedBrief.fullName}`,
                        )}&body=${encodeURIComponent(formatBriefText(submittedBrief))}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#E87A3E] px-5 py-3 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#F28D56]"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Send via Email Client</span>
                      </a>

                      <a
                        href={`https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
                          `${STUDIO_CONFIG.contact.whatsappPrefillMessage}\n\n${formatBriefText(
                            submittedBrief,
                          )}`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#18181D] px-5 py-3 text-xs font-semibold text-white transition-colors hover:border-white/30"
                      >
                        <MessageSquare className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#18181D] px-5 py-3 text-xs font-semibold text-white transition-colors hover:border-white/30"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-[#E87A3E]" aria-hidden="true" />
                        ) : (
                          <Copy className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span>{copied ? 'Copied Brief' : 'Copy Brief'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmittedBrief(null)}
                        className="ml-auto text-xs font-medium text-[#A1A1AA] underline-offset-4 hover:text-white hover:underline"
                      >
                        Edit Brief
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Direct Contact Channels
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  Prefer working through a freelance marketplace or instant messaging? Connect through any configurable studio channel below.
                </p>
              </div>

              <div className="space-y-3">
                {CONTACT_CHANNELS.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={channel.id === 'email' ? undefined : '_blank'}
                    rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="group flex items-start justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#121216] p-5 transition-colors duration-150 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E87A3E]"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#18181D]">
                        <ChannelIcon id={channel.id} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-base font-semibold text-white">
                            {channel.label}
                          </h3>
                          <span className="text-xs text-[#71717A]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs text-[#E87A3E]">{channel.handle}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                          {channel.description}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-[#71717A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#121216] p-5 text-xs leading-relaxed text-[#71717A]">
                All channel URLs, handles, and the pre-filled WhatsApp inquiry message are centrally managed in{' '}
                <code className="font-mono text-[#D4D4D8]">src/config/studioContent.ts</code>{' '}
                for instant studio customization.
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
