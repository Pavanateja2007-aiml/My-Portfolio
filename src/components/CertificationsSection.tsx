import { ArrowUpRight, Award } from 'lucide-react';
import { CERTIFICATES, HONORS } from '../data/profileData';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            Certifications &amp; Honors
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Verified professional certificates in artificial intelligence, data science, generative AI, prompt engineering, and AI infrastructure.
          </p>
        </div>

        {/* Genuine PDF First-Page Certificate Gallery (Unnumbered) */}
        <div
          data-testid="certificates-grid"
          className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {CERTIFICATES.map((cert) => (
            <article
              key={cert.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0B0D] transition-colors duration-200 hover:border-zinc-400 dark:hover:border-zinc-600"
            >
              <a
                href={cert.pdfUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View original PDF certificate for ${cert.title}`}
                className="block overflow-hidden border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900"
              >
                <img
                  src={cert.previewSrc}
                  alt={`${cert.title} certificate issued by ${cert.issuer}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[11/8.5] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </a>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {cert.issuer}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-zinc-950 dark:text-zinc-50">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-5 border-t border-zinc-100 dark:border-zinc-800/80 pt-4">
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-bold text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
                  >
                    <span>View Certificate</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Honors & Recognition */}
        <div className="mt-14 border-t border-zinc-200 dark:border-zinc-800 pt-10">
          <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Honors &amp; Recognition
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {HONORS.map((honor) => (
              <div
                key={honor.title}
                className="flex items-start gap-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0B0D] p-6"
              >
                <Award
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-base font-bold text-zinc-950 dark:text-zinc-50">
                    {honor.title}
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {honor.context}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
