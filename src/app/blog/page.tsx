import Image from "next/image";
import Link from "next/link";

const entries = [
  {
    category: "Avionics · Experimental rocketry",
    title: "Building Wheatley",
    description:
      "The ideas, design decisions, and iterations behind a custom flight computer for rockets and air vehicles.",
    href: "/blog/rocketry/avionics/wheatley",
    image: "/blog/images/wheatley3d.png",
    imageAlt: "3D rendering of the Wheatley flight computer PCB",
    className: "bg-[#142820]",
  },
  {
    category: "Avionics · Launch systems",
    title: "Matchbox",
    description:
      "A compact remote rocket igniter and launch-stand computer, designed as a simple and affordable test bed.",
    href: "/blog/rocketry/avionics/matchbox",
    image: "/blog/images/matchbox/matchbox.png",
    imageAlt: "3D rendering of the Matchbox launch system PCB",
    className: "bg-[#e7e9e9]",
  },
  {
    category: "Engineering · High-power rocketry",
    title: "Designing an L3 rocket",
    description:
      "From requirements and CAD through flight simulation: an overview of the Level 3 rocket design process.",
    href: "/blog/l3/overview",
    image: "/blog/images/l3/CAD.png",
    imageAlt: "CAD model of a high-power rocket",
    className: "bg-[#dce2ea]",
  },
  {
    category: "Infrastructure · Homelab",
    title: "Homelab on a shoestring budget",
    description:
      "A tour of the compute, storage, and networking behind a home-built lab—and the tradeoffs along the way.",
    href: "/blog/homelab/amateur-datacenter",
    image: "/blog/images/proxmox.png",
    imageAlt: "Screenshot of a Proxmox homelab cluster",
    className: "bg-[#e7e9e9]",
  },
];

export default function Page() {
  return (
    <main className="w-full">
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-16 md:pb-16 md:pt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-700">
          Field notes &amp; build logs
        </p>
        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="text-6xl font-medium tracking-[-0.055em] text-stone-950 md:text-8xl">
              The Blog
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-600">
              Projects, experiments, and lessons from software, flight
              hardware, and the business decisions behind ambitious systems.
            </p>
          </div>
          <p className="text-sm text-stone-400">{entries.length} stories</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-5 md:grid-cols-2">
          {entries.map((entry, index) => (
            <Link
              key={entry.href}
              href={entry.href}
              className="group overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/5"
            >
              <div
                className={`relative h-64 overflow-hidden md:h-72 ${entry.className}`}
              >
                <Image
                  src={entry.image}
                  alt={entry.imageAlt}
                  fill
                  sizes="(max-width: 768px) calc(100vw - 3rem), 560px"
                  loading={index === 0 ? "eager" : "lazy"}
                  className="object-contain p-7 transition duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-xs font-bold text-stone-700 backdrop-blur">
                  0{index + 1}
                </span>
              </div>
              <div className="p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-700">
                  {entry.category}
                </p>
                <div className="mt-3 flex items-start justify-between gap-4">
                  <h2 className="text-2xl font-semibold tracking-tight text-stone-950 md:text-3xl">
                    {entry.title}
                  </h2>
                  <span
                    aria-hidden="true"
                    className="mt-1 text-xl text-stone-400 transition group-hover:translate-x-1 group-hover:text-amber-700"
                  >
                    ↗
                  </span>
                </div>
                <p className="mt-3 max-w-xl leading-relaxed text-stone-500">
                  {entry.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
