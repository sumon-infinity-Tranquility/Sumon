import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience"
          title="The journey so far"
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[7px] top-2 h-full w-px bg-gradient-to-b from-amber via-amber/30 to-transparent sm:left-[9px]" />

          <div className="space-y-10">
            {experience.map((item, i) => (
              <Reveal key={item.org} delay={i * 0.08} className="relative pl-8 sm:pl-12">
                {/* Dot */}
                <span className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-amber bg-ink-900 sm:h-5 sm:w-5">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                </span>

                <div className="surface p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold">
                      {item.title}
                    </h3>
                    <span className="rounded-full bg-amber/10 px-3 py-1 text-xs font-medium text-amber">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-cream-200/60">
                    {item.org}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {item.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex gap-2.5 text-sm text-cream-200/75"
                      >
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-amber" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
