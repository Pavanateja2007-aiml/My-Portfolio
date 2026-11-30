import { EDUCATION } from '../data/profileData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            Education
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Academic progression in artificial intelligence, mathematics, and sciences.
          </p>
        </div>

        {/* Compact Academic Timeline (Latest First, Unnumbered) */}
        <ol className="relative mt-12 ml-2 space-y-7 border-l border-zinc-300 dark:border-zinc-800 pl-6 sm:pl-8">
          {EDUCATION.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] sm:-left-[39px] top-7 h-3 w-3 rounded-full border-2 ${
                  item.featured
                    ? 'border-[#1D4ED8] bg-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[#60A5FA]'
                    : 'border-zinc-400 bg-[#FAFAFA] dark:border-zinc-600 dark:bg-[#09090B]'
                }`}
              />

              <article
                className={`rounded-xl border p-7 transition-colors duration-200 ${
                  item.featured
                    ? 'border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0E0E11]'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-[#0B0B0D]'
                }`}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {item.institution}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 tabular-nums shrink-0">
                    {item.period}
                  </p>
                </div>

                <p className="mt-2 text-base font-medium text-zinc-800 dark:text-zinc-200">
                  {item.degree}
                </p>

                {item.secondaryDetail && (
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {item.secondaryDetail}
                  </p>
                )}

                <p className="mt-3 text-sm font-bold text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                  {item.scoreLabel}: {item.scoreValue}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
