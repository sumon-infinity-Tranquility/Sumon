# Sumon Infinity — Personal Portfolio

A fast, animated single-page portfolio for **Md Mahmudul Hasan Sumon** (Sumon Infinity), built with **React + Vite + Tailwind CSS + Framer Motion**, featuring an **"Ask Sumon" AI chatbot** powered by the Anthropic API.

## ✨ Features

- Distinct warm charcoal + amber visual identity (Space Grotesk / Inter type pairing)
- Sections: Hero, About, Skills, Projects, Experience, Contact
- Scroll-triggered animations, smooth-scroll nav with active section tracking
- Dark / light theme toggle (dark by default)
- Contact form → opens email **or** WhatsApp
- Floating **AI chatbot** that answers in first person as Sumon, via a secure serverless function (API key never touches the frontend)
- Fully responsive, mobile-first

## 🚀 Getting started (local)

```bash
npm install
npm run dev
```

Open http://localhost:5173.

> Note: `npm run dev` runs only the frontend, so the chatbot calls to `/api/chat`
> won't work — the widget shows a graceful fallback message. To test the chatbot
> locally with the real API, use the Vercel CLI (below).

### Test the chatbot locally (with real AI replies)

```bash
npm i -g vercel
vercel dev            # serves both the site AND api/chat.js
```

Add your key first — copy `.env.example` to `.env` and set `ANTHROPIC_API_KEY`.

## 📸 Add your photos

Drop two images into `public/images/`:

- `hero.jpg` — the large portrait (Hero section)
- `about.jpg` — the smaller photo (About section)

See `public/images/README.txt` for sizes. Missing images fall back to a styled placeholder.

## 🌐 Deploy (Vercel — recommended)

1. Push this folder to a GitHub repo.
2. Import it at [vercel.com/new](https://vercel.com/new). Vercel auto-detects Vite
   and turns `api/chat.js` into a serverless function.
3. In **Project → Settings → Environment Variables**, add:
   - `ANTHROPIC_API_KEY` = your key from https://console.anthropic.com
   - *(optional)* `ANTHROPIC_MODEL` = `claude-sonnet-5`
4. Deploy. The chatbot works immediately.

> Netlify works too — the function needs a small adapter, or move `api/chat.js`
> into `netlify/functions/`. Ask if you want that set up.

## 🔒 Security

- The Anthropic API key is read only inside `api/chat.js` (server-side). It is
  never bundled into the frontend and never sent to the browser.
- `.env` is git-ignored. Only `.env.example` is committed.

## ✏️ Editing content

All text (bio, skills, projects, contacts) lives in **`src/data.js`**.
The chatbot's knowledge base is in **`api/chat.js`** — keep the two in sync when
you edit facts about yourself.

## 🎨 Tech

| | |
|---|---|
| Framework | React 18 + Vite 5 |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion |
| Icons | lucide-react |
| AI | Anthropic Messages API (`claude-sonnet-5`) |
