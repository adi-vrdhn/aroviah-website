import Image from "next/image";
import type { Metadata } from "next";

const openings = [
  {
    title: "Web Developer",
    details: [
      "Build responsive web applications",
      "Work with React/Next.js & APIs",
      "Collaborate with the founding team",
    ],
  },
  {
    title: "UI/UX Designer",
    details: [
      "Design user-friendly interfaces",
      "Create wireframes & prototypes",
      "Improve user experience",
    ],
  },
  {
    title: "Digital Marketing",
    details: [
      "Manage social media content",
      "Support marketing campaigns",
      "Conduct market research",
    ],
  },
  {
    title: "Operations & Partnerships",
    details: [
      "Coordinate with hospitals & partners",
      "Support daily operations",
      "Manage communication & outreach",
    ],
  },
] as const;

export const metadata: Metadata = {
  title: "Coming Soon",
  description:
    "Aroviah is coming soon. Explore open roles and apply to join the team.",
};

export default function HomePage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[linear-gradient(180deg,_#f8fbff_0%,_#eef5ff_52%,_#f7faff_100%)]">
      <div className="absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(circle_at_top,_rgba(66,123,255,0.18),_transparent_58%)]" />
      <div className="absolute left-1/2 top-32 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#dbeafe] blur-3xl" />

      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 pt-4 pb-10 sm:px-10 sm:pt-6 lg:px-12">
        <div className="flex flex-1 flex-col justify-between gap-14">
          <section className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
            <div className="max-w-3xl">
              <Image
                src="/landing/logo.png"
                alt="Aroviah logo"
                width={320}
                height={320}
                className="block h-40 w-40 rounded-3xl object-contain sm:h-52 sm:w-52"
                priority
              />
              <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-[-0.05em] text-[#0f274a] sm:text-6xl lg:text-7xl">
                Aroviah
                <span className="mt-2 block text-2xl font-medium tracking-[-0.03em] text-[#3f69a6] sm:text-3xl lg:text-4xl">
                  (a curabrdige venture)
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-[#4c6487] sm:text-lg">
                We&apos;re building Aroviah and assembling the founding team.
                If you&apos;d like to help shape it, explore the open roles
                below.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://forms.gle/rsbpw5vMWYPuitoX6"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#174ea6] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#123d84]"
                >
                  Apply now
                </a>
                <a
                  href="#roles"
                  className="inline-flex items-center justify-center rounded-full border border-[#c4d6f6] bg-white/85 px-6 py-3 text-sm font-medium text-[#17427e] transition hover:border-[#9ebced] hover:bg-white"
                >
                  View roles
                </a>
              </div>
            </div>

            <aside className="mx-auto w-full max-w-[360px] self-start lg:mx-0 lg:justify-self-end">
              <div className="rounded-[32px] border border-white/75 bg-white/72 p-3 shadow-[0_22px_80px_rgba(24,68,136,0.14)] backdrop-blur">
                <div className="overflow-hidden rounded-[24px] border border-[#dce8fb] bg-[#f7fbff]">
                  <Image
                    src="/landing/aroviah-flyer.png"
                    alt="Aroviah jobs flyer"
                    width={1067}
                    height={1475}
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </aside>
          </section>

          <section
            id="roles"
            className="grid gap-4 pb-10 sm:grid-cols-2 xl:grid-cols-4"
          >
            {openings.map((opening, index) => (
              <article
                key={opening.title}
                className="rounded-[28px] border border-white/70 bg-white/78 p-6 shadow-[0_18px_60px_rgba(24,68,136,0.08)] backdrop-blur"
              >
                <div className="text-sm font-medium text-[#5f85c7]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[#10284c]">
                  {opening.title}
                </h2>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-[#577091]">
                  {opening.details.map((detail) => (
                    <li key={detail} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#4f82db]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
