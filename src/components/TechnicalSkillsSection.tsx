import { SKILL_CATEGORIES } from '../data/profileData';

export function TechnicalSkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Core languages, machine learning frameworks, generative AI tooling, backend engineering, cloud infrastructure, and MLOps practices.
          </p>
        </div>

        {/* Responsive 3-Column Grid of All Nine Unnumbered Skill Categories */}
        <div
          data-testid="skills-grid"
          className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SKILL_CATEGORIES.map((group) => (
            <article
              key={group.id}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0B0D] p-7"
            >
              <h3 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                {group.category}
              </h3>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 px-2.5 py-1 text-xs font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
