import { EXPERIENCES } from '../data/profileData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            Experience &amp; Internships
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Seven industry internships across AI, data science, and enterprise systems.
          </p>
        </div>

        {/* Refined Vertical Timeline (Unnumbered) */}
        <ol
          data-testid="experience-timeline"
          className="relative mt-12 ml-2 space-y-7 border-l border-zinc-300 dark:border-zinc-800 pl-6 sm:pl-8"
        >
          {EXPERIENCES.map((exp) => (
            <li key={exp.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-7 h-3 w-3 rounded-full border-2 border-zinc-400 bg-[#FAFAFA] dark:border-zinc-600 dark:bg-[#09090B]"
              />

              <article className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0B0D] p-7">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {exp.organization}
                    </h3>
                    <p className="mt-0.5 text-sm font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                      {exp.role}
                    </p>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 tabular-nums shrink-0">
                    {exp.period} ({exp.duration})
                  </p>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {exp.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
