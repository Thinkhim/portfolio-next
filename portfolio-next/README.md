# Himanshu Srivastava — QA Engineer Portfolio

Production-ready Next.js portfolio with a secure contact form powered by [Resend](https://resend.com).

---

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Contact Form Setup (Resend — free tier, no custom domain required)

The contact form uses Resend's free tier. All submissions are delivered to your personal Gmail. No custom domain is needed.

### Step 1 — Create a Resend account

1. Go to [resend.com](https://resend.com) and sign up with your Gmail address (`himanshusrivastava2511@gmail.com`).
2. Verify your email address when prompted.

> **Important:** On Resend's free tier, you can only send emails **to the email address you signed up with**. Make sure `CONTACT_EMAIL` matches your Resend account email exactly.

### Step 2 — Get your API key

1. In the Resend dashboard, go to **API Keys → Create API Key**.
2. Give it a name (e.g. `portfolio-contact`), set permission to **Sending access**.
3. Copy the key — it starts with `re_`.

### Step 3 — Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your values:

```env
RESEND_API_KEY=re_your_actual_api_key_here
CONTACT_EMAIL=himanshusrivastava2511@gmail.com
```

> `.env.local` is in `.gitignore` — it will never be committed.

### Step 4 — Run and test

```bash
npm run dev
```

Submit the contact form at [http://localhost:3000/#contact](http://localhost:3000/#contact). You should receive an email at your Gmail within seconds.

---

## Deploying to Vercel

### Step 1 — Push to GitHub

```bash
git add .
git commit -m "production-ready portfolio"
git push
```

### Step 2 — Import on Vercel

1. Go to [vercel.com/new](https://vercel.com/new).
2. Import your GitHub repository.
3. Framework preset: **Next.js** (auto-detected).

### Step 3 — Add environment variables

In the Vercel project settings → **Environment Variables**, add:

| Name | Value |
|---|---|
| `RESEND_API_KEY` | `re_your_actual_api_key_here` |
| `CONTACT_EMAIL` | `himanshusrivastava2511@gmail.com` |

### Step 4 — Deploy

Click **Deploy**. Your portfolio will be live at `https://your-project.vercel.app`.

---

## How the contact form works

```
Visitor fills form
      │
      ▼
Client-side validation (name, email, subject, message)
      │
      ▼
POST /api/contact  (server-only — API key never reaches the browser)
      │
      ├─ Content-type check
      ├─ Body size limit (8 KB max)
      ├─ IP rate limit (3 requests / IP / 15 min)
      ├─ Honeypot check (bots fill hidden field → silent 200)
      ├─ Min fill-time check (< 4 s → rejected)
      ├─ Input sanitization (strips <>"'` and header-injection chars)
      ├─ Server-side validation
      │
      ▼
Resend API
  from:    onboarding@resend.dev
  to:      CONTACT_EMAIL (your Gmail, server-side only)
  replyTo: visitor's email  ← clicking Reply in Gmail goes to the sender
      │
      ▼
Email delivered to your Gmail
```

---

## Production build

```bash
npm run build
npm run start
```

---

## Environment variables reference

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | ✅ | Resend API key from resend.com/api-keys |
| `CONTACT_EMAIL` | ✅ | Your Gmail — must match your Resend account email |
