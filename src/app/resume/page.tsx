import { getResumeInfo } from "@/lib/resume";

const formatResumeDate = (d: string) => {
  if (!d) return "Current";
  const _d = new Date(d);
  const month = _d.toLocaleString("default", { month: "long" });

  return `${month} ${_d.getFullYear()}`;
};

export default function Page() {
  const resumeData = getResumeInfo();

  return (
    <main className="w-full">
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-14 md:pb-20 md:pt-20">
        <div className="flex flex-col justify-between gap-8 border-b border-stone-300 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-700">
              Resume
            </p>
            <h1 className="mt-4 text-5xl font-medium tracking-[-0.055em] text-stone-950 md:text-7xl">
              {resumeData.basics.name}
            </h1>
            <p className="mt-4 text-lg text-stone-500">
              Software engineer · Pursuing finance
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {resumeData.basics.profiles.map((profile) => (
              <a
                key={profile.network}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-stone-950 hover:text-stone-950"
              >
                {profile.network}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <aside>
            <h2 className="sticky top-8 text-xs font-semibold uppercase tracking-[0.22em] text-stone-400">
              Education
            </h2>
          </aside>
          <div className="space-y-5">
            {resumeData.education.map((education) => (
              <article
                key={`${education.institution}-${education.area}`}
                className="rounded-[1.5rem] border border-stone-200 bg-white p-6 md:p-8"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row">
                  <div>
                    <h3 className="text-xl font-bold text-stone-950">
                      {education.institution}
                    </h3>
                    <p className="mt-1 text-stone-600">
                      {education.studyType}, {education.area}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-amber-700">
                    Graduated {formatResumeDate(education.endDate)}
                  </p>
                </div>
                <p className="mt-5 text-sm text-stone-500">{education.gpa} GPA</p>
              </article>
            ))}
          </div>

          <aside className="border-t border-stone-200 pt-8 lg:border-t-0 lg:pt-0">
            <h2 className="sticky top-8 text-xs font-semibold uppercase tracking-[0.22em] text-stone-400">
              Experience
            </h2>
          </aside>
          <div className="space-y-4">
            {resumeData.work.map((work) => (
              <article
                key={`${work.company}-${work.position}-${work.startDate}`}
                className="rounded-[1.5rem] border border-stone-200 bg-white p-6 transition hover:border-stone-300 md:p-8"
              >
                <div className="flex flex-col justify-between gap-3 md:flex-row">
                  <div>
                    <h3 className="text-xl font-bold text-stone-950">
                      {work.position}
                    </h3>
                    <a
                      href={work.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-stone-600 hover:text-amber-700"
                    >
                      {work.company}
                    </a>
                  </div>
                  <time className="shrink-0 text-sm font-semibold text-stone-500">
                    {formatResumeDate(work.startDate)} —{" "}
                    {formatResumeDate(work.endDate)}
                  </time>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-stone-600">
                  {work.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="relative pl-5 before:absolute before:left-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-amber-600"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <aside className="border-t border-stone-200 pt-8 lg:border-t-0 lg:pt-0">
            <h2 className="sticky top-8 text-xs font-semibold uppercase tracking-[0.22em] text-stone-400">
              Projects
            </h2>
          </aside>
          <div className="grid gap-4 md:grid-cols-2">
            {resumeData.projects.map((project) => (
              <article
                key={project.name}
                className="flex flex-col rounded-[1.5rem] border border-stone-200 bg-white p-6 md:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold leading-tight text-stone-950">
                    {project.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-stone-100 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-stone-500">
                    {project.type.replace(" Project", "")}
                  </span>
                </div>
                <ul className="mt-5 space-y-2 text-sm leading-relaxed text-stone-600">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-stone-200 px-2 py-1 text-xs text-stone-500"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
