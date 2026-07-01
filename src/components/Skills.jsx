import { motion } from 'framer-motion'
import { Briefcase, Server, Code2, Rocket } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skillGroups } from '../data'

const iconMap = { Briefcase, Server, Code2, Rocket }

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="Skills"
          title="What I bring to the table"
          subtitle="A mix of operational muscle and hands-on technical skills — grouped by how I actually use them."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, i) => {
            const Icon = iconMap[group.icon] || Rocket
            return (
              <Reveal key={group.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="surface group h-full overflow-hidden p-6 sm:p-7"
                >
                  <div className="mb-5 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber/10 text-amber transition-colors group-hover:bg-amber group-hover:text-ink-950">
                      <Icon size={22} />
                    </div>
                    <span className="font-display text-4xl font-bold text-white/5 transition-colors group-hover:text-amber/20">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-sm text-cream-200/60">{group.blurb}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
