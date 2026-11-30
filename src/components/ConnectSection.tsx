import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/profileData';

export function ConnectSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="connect"
      className="scroll-mt-20 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-28 lg:px-8 lg:pt-28 lg:pb-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[minmax(0,380px)_minmax(0,1fr)] xl:gap-20">
          {/* Second Attached Monochrome Formal Portrait (Strictly Black-and-White in Both Themes) */}
          <div
            data-testid="connect-portrait-frame"
            className="mx-auto w-full max-w-[340px] overflow-hidden rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-black shadow-[0_22px_50px_-26px_rgba(0,0,0,0.22)] dark:shadow-[0_26px_64px_-28px_rgba(0,0,0,0.85)] sm:max-w-[360px] lg:mx-0 lg:max-w-none"
          >
            <img
              src={PROFILE.portraits.connectMonochrome.src}
              alt={PROFILE.portraits.connectMonochrome.alt}
              referrerPolicy="no-referrer"
              className="block aspect-[4/5] w-full object-cover object-top scale-[1.05] grayscale"
            />
          </div>

          {/* Minimal, Sophisticated Contact Details */}
          <div className="max-w-xl lg:max-w-none">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
              Connect With Me
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-[17px]">
              {PROFILE.connectClosingMessage}
            </p>

            <p className="mt-2.5 text-sm text-zinc-500 dark:text-zinc-400">
              {PROFILE.fullName} · {PROFILE.location}
            </p>

            <div className="mt-8 space-y-6 border-t border-zinc-200 dark:border-zinc-800 pt-8">
              {/* Direct Email */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Email
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 break-all text-[15px] font-bold text-zinc-950 dark:text-zinc-100 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] sm:text-base"
                  >
                    <Mail className="h-4 w-4 shrink-0 opacity-75" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email to clipboard"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 px-3 py-1 text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Professional Links */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-[#1D4ED8] dark:bg-[#3B82F6] px-5 py-2 text-sm font-bold text-white hover:opacity-90 whitespace-nowrap"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 px-5 py-2 text-sm font-bold text-zinc-950 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 px-5 py-2 text-sm font-bold text-zinc-950 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
