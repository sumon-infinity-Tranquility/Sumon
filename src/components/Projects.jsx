import { motion } from 'framer-motion'
import { ArrowUpRight, Dot } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { projects } from '../data'

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built & helped run"
          subtitle="From full-time operations to product concepts and personal brands."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="surface group relative flex h-full flex-col overflow-hidden p-6 sm:p-8"
              >
                {/* Accent bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.accent} opacity-70`}
                />

                <div className="mb-4 flex items-center justify-between">
                  <span className="tag !border-amber/30 !text-amber">{p.tag}</span>
                  <span className="text-sm text-cream-200/50">{p.year}</span>
                </div>

                {/* Thumbnail placeholder — swap for a real image if you have one */}
                <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-xl border border-white/5">
                  <div
                    className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${p.accent} opacity-90`}
                  >
                    <span className="font-display text-3xl font-bold text-ink-950/70">
                      {p.name.split(' ')[0]}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-sm text-cream-200/60">
                  <span className="font-medium text-amber">{p.role}</span>
                  <Dot size={16} className="text-cream-200/30" />
                  <span>{p.year}</span>
                </div>

                <h3 className="mt-1 font-display text-2xl font-bold">
                  {p.name}
                </h3>
                <p className="mt-2 flex-1 text-cream-200/70">{p.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-md bg-white/[0.04] px-2.5 py-1 text-xs text-cream-200/70"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-amber hover:gap-2 transition-all"
                  >
                    Visit project <ArrowUpRight size={16} />
                  </a>
                )}
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
