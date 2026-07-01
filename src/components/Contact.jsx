import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  MessageCircle,
  Send,
  Facebook,
  Instagram,
  Linkedin,
  Phone,
  ArrowUpRight,
} from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { contacts, profile } from '../data'

const socialIcons = { Facebook, Instagram, Linkedin }

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const primaryWa = contacts.whatsapp[0]

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const sendEmail = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`,
    )
    window.location.href = `mailto:${contacts.emails[0].value}?subject=${subject}&body=${body}`
  }

  const sendWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi Sumon! ${form.message ? form.message : "I saw your portfolio and wanted to reach out."}${
        form.name ? `\n— ${form.name}` : ''
      }`,
    )
    window.open(`https://wa.me/${primaryWa.intl}?text=${text}`, '_blank')
  }

  return (
    <section id="contact" className="section-pad">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          subtitle="Whether it's a venture, a project, or a quick question — I'm one message away."
          align="center"
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          {/* Left: quick channels */}
          <Reveal className="space-y-4">
            {/* WhatsApp */}
            <div className="surface p-6">
              <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
                <MessageCircle size={18} className="text-amber" /> WhatsApp
              </h3>
              <div className="space-y-3">
                {contacts.whatsapp.map((wa) => (
                  <a
                    key={wa.intl}
                    href={`https://wa.me/${wa.intl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-colors hover:border-amber/40"
                  >
                    <div>
                      <p className="text-sm font-medium">{wa.label}</p>
                      <p className="text-sm text-cream-200/60">{wa.number}</p>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-cream-200/40 transition-colors group-hover:text-amber"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Emails */}
            <div className="surface p-6">
              <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
                <Mail size={18} className="text-amber" /> Email
              </h3>
              <div className="space-y-3">
                {contacts.emails.map((em) => (
                  <a
                    key={em.value}
                    href={`mailto:${em.value}`}
                    className="group flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-colors hover:border-amber/40"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{em.label}</p>
                      <p className="truncate text-sm text-cream-200/60">{em.value}</p>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="ml-3 flex-shrink-0 text-cream-200/40 transition-colors group-hover:text-amber"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Telegram + socials */}
            <div className="surface p-6">
              <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
                <Send size={18} className="text-amber" /> More ways to connect
              </h3>
              <a
                href={contacts.telegram.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group mb-4 flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-colors hover:border-amber/40"
              >
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-amber" />
                  <span className="text-sm">Telegram · {contacts.telegram.number}</span>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-cream-200/40 transition-colors group-hover:text-amber"
                />
              </a>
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
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-cream-100 transition-all hover:-translate-y-1 hover:border-amber hover:text-amber"
                    >
                      <Icon size={18} />
                    </a>
                  )
                })}
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <form onSubmit={sendEmail} className="surface flex h-full flex-col p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold">Send a message</h3>
              <p className="mt-1 text-sm text-cream-200/60">
                This opens your email app — or send it straight to WhatsApp.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm text-cream-200/70">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition-colors focus:border-amber/60"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm text-cream-200/70">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={set('email')}
                    placeholder="you@email.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition-colors focus:border-amber/60"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm text-cream-200/70">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={set('message')}
                    placeholder="What would you like to talk about?"
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition-colors focus:border-amber/60"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="btn-primary flex-1"
                >
                  <Mail size={17} /> Send email
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={sendWhatsApp}
                  className="btn-ghost flex-1"
                >
                  <MessageCircle size={17} /> WhatsApp
                </motion.button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
