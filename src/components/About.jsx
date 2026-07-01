import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { profile } from '../data'

const values = [
  { k: 'Operations', v: 'Systems that keep ventures running.' },
  { k: 'Technology', v: 'Where I like to build and experiment.' },
  { k: 'Ideas', v: 'From napkin concept to real pitch.' },
]

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="About"
          title="A builder between business and tech"
        />

        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Photo */}
          <Reveal className="relative mx-auto w-full max-w-xs lg:sticky lg:top-28">
            <div className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-br from-amber/20 to-coral/10 blur-xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-ink-800 shadow-card">
              {/* ABOUT PHOTO PLACEHOLDER — drop /public/images/about.jpg */}
              <img
                src={profile.aboutPhoto}
                alt={`${profile.name} — about`}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  e.currentTarget.nextSibling.style.display = 'flex'
                }}
              />
              <div className="absolute inset-0 hidden flex-col items-center justify-center gap-2 bg-gradient-to-br from-ink-700 to-ink-850 text-center text-cream-200/50">
                <span className="font-display text-5xl font-bold text-amber/40">S</span>
                <span className="text-xs">/public/images/about.jpg</span>
              </div>
            </div>
          </Reveal>

          {/* Text */}
          <div>
            <Reveal>
              <div className="surface relative p-6 sm:p-8">
                <Quote className="absolute -top-3 left-6 h-8 w-8 rounded-lg bg-amber p-1.5 text-ink-950" />
                <p className="text-lg leading-relaxed text-cream-100/90">
                  {profile.bio}
                </p>
              </div>
            </Reveal>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {values.map((item, i) => (
                <Reveal key={item.k} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="surface h-full p-5"
                  >
                    <h3 className="font-display text-lg font-semibold text-amber">
                      {item.k}
                    </h3>
                    <p className="mt-1.5 text-sm text-cream-200/70">{item.v}</p>
                  </motion.div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <p className="mt-6 text-cream-200/70">
                Currently: <span className="text-cream-100">{profile.role}</span>.
                I care about doing the unglamorous work well — the procurement
                sheets, the vendor calls, the late-night debugging — because
                that&apos;s what turns an idea into something real.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
