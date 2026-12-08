import Link from "next/link";
import Image from "next/image";

export default function Page() {
  return (
    <main className="w-full">
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="grid items-end gap-12 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <div className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
              <span className="h-px w-10 bg-amber-600" />
              Software, finance, flight
            </div>
            <h1 className="max-w-4xl text-6xl font-medium leading-[0.92] tracking-[-0.055em] text-stone-950 sm:text-7xl lg:text-[6.5rem]">
              Hello, I'm Nate.
            </h1>
            <p className="mt-8 max-w-2xl text-xl leading-relaxed text-stone-600 md:text-2xl">
              I build software and hardware for complex systems, and I’m
              pursuing finance to broaden how I think about complex decisions
              and systems.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/resume"
                className="rounded-full bg-stone-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-amber-700"
              >
                View résumé
              </Link>
              <Link
                href="/blog"
                className="rounded-full border border-stone-300 px-6 py-3.5 text-sm font-semibold text-stone-900 transition hover:-translate-y-0.5 hover:border-stone-950"
              >
                Explore the blog
              </Link>
            </div>
          </div>

          <aside className="border-l border-stone-300 pl-6 md:pl-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
              Currently
            </p>
            <p className="mt-4 text-lg leading-snug text-stone-800">
              Building flight hardware and GNC systems—and pursuing finance.
            </p>
          </aside>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto grid max-w-6xl divide-y divide-stone-200 px-6 md:grid-cols-2 md:divide-y-0 xl:grid-cols-4 xl:divide-x">
          {[
            ["Software", "Cloud platforms, web apps, and enterprise systems"],
            [
              "Finance & strategy",
              "Exploring financial analysis, markets, and strategy",
            ],
            ["Hardware", "Avionics, PCBs, RF, sensors, and ground stations"],
            ["Flight", "GNC, state-space design, and high-power rockets"],
          ].map(([title, detail]) => (
            <div key={title} className="py-7 md:px-8 xl:first:pl-0 xl:last:pr-0">
              <p className="text-sm font-bold text-stone-950">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-500">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-700">
              Selected work
            </p>
            <h2 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-stone-950 md:text-5xl">
              Engineering ideas into reality.
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden border-b border-stone-300 pb-1 text-sm font-semibold text-stone-700 transition hover:border-stone-950 md:block"
          >
            All projects
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Link
            href="/blog/rocketry/avionics/wheatley"
            className="group overflow-hidden rounded-[2rem] border border-stone-200 bg-[#142820]"
          >
            <div className="relative h-72 overflow-hidden md:h-96">
              <Image
                src="/blog/images/wheatley3d.png"
                alt="Wheatley custom flight computer PCB"
                fill
                sizes="(max-width: 768px) calc(100vw - 3rem), (max-width: 1280px) 50vw, 560px"
                loading="eager"
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 p-7 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                  Avionics
                </p>
                <h3 className="mt-2 text-3xl font-medium">Wheatley</h3>
              </div>
            </div>
          </Link>

          <Link
            href="/blog/l3/overview"
            className="group overflow-hidden rounded-[2rem] border border-stone-200 bg-[#dce2ea]"
          >
            <div className="relative h-72 overflow-hidden md:h-96">
              <Image
                src="/blog/images/l3/CAD.png"
                alt="Minimum diameter L3 rocket CAD model"
                fill
                sizes="(max-width: 768px) calc(100vw - 3rem), (max-width: 1280px) 50vw, 560px"
                className="object-contain p-8 transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/70 to-transparent p-7 pt-24 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                  High-power rocketry
                </p>
                <h3 className="mt-2 text-3xl font-medium">Minimum Diameter L3</h3>
              </div>
            </div>
          </Link>

          <Link
            href="/blog/rocketry/avionics/matchbox"
            className="group flex min-h-72 items-center overflow-hidden rounded-[2rem] border border-stone-200 bg-[#edf0f2] p-8 transition hover:-translate-y-1 md:col-span-1"
          >
            <div className="relative h-56 w-1/2">
              <Image
                src="/blog/images/matchbox/matchbox.png"
                alt="Matchbox remote launch system PCB"
                fill
                sizes="(max-width: 768px) 50vw, 280px"
                className="object-contain"
              />
            </div>
            <div className="w-1/2 pl-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
                Launch systems
              </p>
              <h3 className="mt-3 text-3xl font-medium text-stone-950">Matchbox</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-500">
                A remote igniter and launch stand.
              </p>
            </div>
          </Link>

          <Link
            href="/blog/homelab/amateur-datacenter"
            className="group flex min-h-72 flex-col justify-between rounded-[2rem] bg-stone-950 p-8 text-white transition hover:-translate-y-1"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
              Infrastructure
            </p>
            <div>
              <h3 className="text-3xl font-medium">The Amateur Datacenter</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-400">
                Proxmox, virtualization, storage, networking, and the lessons
                learned in between.
              </p>
            </div>
          </Link>
        </div>
      </section>

      <section className="border-t border-stone-200">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-700">
            Milestones
          </p>
          <div className="mt-9 grid gap-12 md:grid-cols-3">
            {[
              {
                date: "2024",
                title: "Amateur radio",
                text: "Technician, General, and Amateur Extra class licenses.",
              },
              {
                date: "2025",
                title: "L1 certification",
                text: "Launched an H219-powered rocket to roughly 1,500 feet.",
              },
              {
                date: "Next",
                title: "Finance meets engineering",
                text: "Pursuing finance alongside continued work on flight hardware and GNC.",
              },
            ].map((item) => (
              <article key={item.title} className="border-t border-stone-300 pt-5">
                <time className="text-sm font-semibold text-amber-700">{item.date}</time>
                <h3 className="mt-5 text-xl font-bold text-stone-950">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-stone-500">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
