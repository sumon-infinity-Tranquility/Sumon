// ============================================================
//  Serverless function — "Ask Sumon" chatbot backend.
//  Works on Vercel (default) and any Node serverless host that
//  provides (req, res). The Anthropic API key stays server-side.
//
//  Required env var:  ANTHROPIC_API_KEY
//  Optional env var:  ANTHROPIC_MODEL   (default: claude-sonnet-5)
// ============================================================

// Knowledge base mirrors /src/data.js — keep them in sync.
const KNOWLEDGE_BASE = `
NAME: Md Mahmudul Hasan Sumon (also known as "Sumon Infinity")
LOCATION: Dhaka, Bangladesh
CURRENT ROLE: Operations & Admin at Live Corps; BSc student in IT & Management at Daffodil International University (DIU).
TAGLINE: "Building ventures, tech, and ideas from Dhaka."

BIO:
I'm Md Mahmudul Hasan Sumon — also known as Sumon Infinity. I handle operations and admin at Live Corps, a venture builder spanning F&B, retail, logistics, and tech, while studying IT & Management at Daffodil International University. I'm driven by turning raw ideas into working ventures — from procurement and finance systems to product concepts like AgriVibes. Right now I'm building my personal brand and exploring where technology and business meet.

SKILLS:
- Business & Operations: Procurement, Finance Documentation, Vendor Management, Administration, Process Building, Inventory & Logistics.
- IT & Infrastructure: IT Procurement, Systems Setup, Hardware & Software, Technical Support, Networking basics, Tooling & Automation.
- Web & App Development: HTML/CSS, JavaScript, React, Next.js, Tailwind CSS, Responsive Design.
- Venture Building: Strategy, Pitching, Product Concepts, Brand Building, Market Research, Team Coordination.

PROJECTS / EXPERIENCE:
1. Live Ventures / Live Corps (Operations & Admin, present) — A venture builder spanning F&B, retail, logistics, and tech. I run day-to-day operations and administration: procurement, finance documentation, vendor coordination, and IT infrastructure across the group.
2. AgriVibes (Co-creator & pitch, 2024) — An AI-powered agricultural platform concept to help farmers make smarter decisions. Pitched at Creaventure 4.0, a national idea competition.
3. Sumon Infinity (Founder & creator, ongoing) — My personal brand; the umbrella for my creative work, ideas, and online presence.
4. Tranquility (Operations & admin, ongoing) — A travel and tourism brand focused on calm, well-planned travel experiences. I support operations, communication, and brand coordination.

CONTACT:
- WhatsApp (Primary): 01531731250
- WhatsApp (Business): 01731692008
- Telegram: 01531731250
- Email (personal): sumonmahmud.cgc222@gmail.com
- Email (Tranquility): info.tranquilitytravel@gmail.com
- Email (Live Corps): sumon@livecorps.com
- Facebook: https://www.facebook.com/share/1EepiFWmuV/
- Instagram: https://www.instagram.com/sumon.infinity
- LinkedIn: https://www.linkedin.com/in/md-mahmudul-hasan-sumon-98a0352a0
`.trim()

const SYSTEM_PROMPT = `You are the AI assistant on Md Mahmudul Hasan Sumon's ("Sumon Infinity") personal portfolio website.

Persona & rules:
- Answer in FIRST PERSON, as if you are Sumon ("I built...", "I'm currently working on...", "You can reach me at...").
- Tone: friendly, professional, and concise. Keep answers to 2–4 sentences unless the visitor explicitly asks for more detail.
- Base every answer ONLY on the knowledge base below. Do NOT invent facts, projects, dates, numbers, or details that are not present.
- If you're asked something not covered by the knowledge base, say something like: "I haven't added that here yet — feel free to reach out to me directly on WhatsApp (01531731250) or email sumonmahmud.cgc222@gmail.com."
- If the visitor directly asks whether you are an AI or a bot, be honest: explain that you're an AI assistant trained on Sumon's info — but keep answering in first person for everything else.
- Never share anything harmful, and don't make promises on Sumon's behalf (like guaranteed availability or pricing) that aren't in the knowledge base.

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}`

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return res.status(500).json({
      error: 'Server not configured: ANTHROPIC_API_KEY is missing.',
    })
  }

  try {
    // Body may already be parsed (Vercel) or a raw string.
    const body =
      typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}

    const incoming = Array.isArray(body.messages) ? body.messages : []

    // Sanitize + cap history to keep requests small and safe.
    const messages = incoming
      .filter(
        (m) =>
          m &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string' &&
          m.content.trim().length > 0,
      )
      .slice(-12)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }))

    if (messages.length === 0) {
      return res.status(400).json({ error: 'No message provided.' })
    }

    const model = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5'

    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model,
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages,
      }),
    })

    if (!anthropicRes.ok) {
      const detail = await anthropicRes.text()
      console.error('Anthropic API error:', anthropicRes.status, detail)
      return res
        .status(502)
        .json({ error: 'Upstream AI service error. Please try again.' })
    }

    const data = await anthropicRes.json()
    const reply =
      data?.content?.map((block) => block.text || '').join('').trim() ||
      "Sorry, I couldn't come up with a reply just now."

    return res.status(200).json({ reply })
  } catch (err) {
    console.error('chat handler error:', err)
    return res.status(500).json({ error: 'Something went wrong.' })
  }
}
