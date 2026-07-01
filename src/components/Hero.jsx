import { motion } from 'framer-motion'
import { ArrowDownRight, MapPin, Sparkles } from 'lucide-react'
import { profile, stats } from '../data'

export default function Hero() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-amber/20 blur-[120px]" />
      <div className="pointer-events-none absolute top-40 -left-20 h-80 w-80 rounded-full bg-coral/10 blur-[120px]" />

      <div className="container-x grid items-center gap-12 pb-20 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: copy */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-cream-200/80"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for new work & collaborations
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="heading-xl mt-6"
          >
            Md Mahmudul <br className="hidden sm:block" />
            Hasan <span className="gradient-text">Sumon</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-5 max-w-xl text-lg text-cream-200/80 sm:text-xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-cream-200/60"
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={15} className="text-amber" /> aka {profile.alias}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-amber" /> {profile.location}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <button onClick={() => go('projects')} className="btn-primary">
              View projects <ArrowDownRight size={18} />
            </button>
            <button onClick={() => go('contact')} className="btn-ghost">
              Contact me
            </button>
          </motion.div>

          {/* Stats */}
          <motion.dl
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="surface px-4 py-4">
                <dt className="font-display text-2xl font-bold text-amber sm:text-3xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-cream-200/60">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right: photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-amber/30 via-transparent to-coral/20 blur-2xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-ink-800 shadow-card">
            {/* HERO PHOTO PLACEHOLDER — drop /public/images/hero.jpg */}
            <img
              src={profile.heroPhoto}
              alt={`${profile.name} — portrait`}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
                e.currentTarget.nextSibling.style.display = 'flex'
              }}
            />
            <div className="absolute inset-0 hidden flex-col items-center justify-center gap-2 bg-gradient-to-br from-ink-700 to-ink-850 text-center text-cream-200/50">
              <span className="font-display text-6xl font-bold text-amber/40">S</span>
              <span className="text-sm">Add your photo →</span>
              <span className="text-xs text-cream-200/30">/public/images/hero.jpg</span>
            </div>

            {/* Floating badge */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/10 bg-ink-950/70 px-4 py-3 backdrop-blur-md">
              <div>
                <p className="font-display text-sm font-semibold">Sumon Infinity</p>
                <p className="text-xs text-cream-200/60">Ops · Tech · Ventures</p>
              </div>
              <span className="animate-float text-2xl">✦</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
