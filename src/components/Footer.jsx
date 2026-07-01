import { Facebook, Instagram, Linkedin, ArrowUp } from 'lucide-react'
import { contacts, profile, nav } from '../data'

const socialIcons = { Facebook, Instagram, Linkedin }

export default function Footer() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="border-t border-white/10 py-12">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <button
              onClick={() => go('home')}
              className="flex items-center gap-2 font-display text-lg font-bold"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber text-ink-950">
                S
              </span>
              Sumon Infinity
            </button>
            <p className="mt-4 text-sm text-cream-200/60">{profile.tagline}</p>
          </div>

          <div className="flex gap-16">
            <div>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-cream-200/50">
                Navigate
              </h4>
              <ul className="space-y-2">
                {nav.slice(1).map((n) => (
                  <li key={n.id}>
                    <button onClick={() => go(n.id)} className="link-muted text-sm">
                      {n.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-cream-200/50">
                Social
              </h4>
              <div className="flex gap-3">
                {contacts.socials.map((s) => {
                  const Icon = socialIcons[s.icon]
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-cream-100 transition-colors hover:border-amber hover:text-amber"
                    >
                      <Icon size={17} />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-sm text-cream-200/50">
            © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind.
          </p>
          <button
            onClick={() => go('home')}
            className="flex items-center gap-2 text-sm text-cream-200/60 transition-colors hover:text-amber"
          >
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  )
}
