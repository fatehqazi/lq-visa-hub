# LQ VISA HUB

Premium, responsive Next.js website for a Pakistan-based visa consultancy business. It includes visit visa services, study abroad guidance, documentation support, a conversion-focused contact section, and a Groq-powered AI visa assistant.

Business content is editable from one place:

```bash
lib/business-data.ts
```

Update phone, WhatsApp number, email, address, services, countries, fees, visa types, and social links there.

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Groq API
- Vercel-ready deployment

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` in the project root:

```bash
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.1-8b-instant
```

`GROQ_MODEL` is optional. If you remove it, the app uses `llama-3.1-8b-instant`.

3. Run the development server:

```bash
npm run dev
```

4. Open:

```bash
http://localhost:3000
```

## Build

```bash
npm run build
```

Optional checks:

```bash
npm run lint
npm run typecheck
```

## Free Vercel Deployment

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Add the environment variable in Vercel Project Settings:

```bash
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.1-8b-instant
```

4. Deploy.

## Replaceable Contact Details

- Phone: `+92 300 1234567`
- WhatsApp link: `https://wa.me/923001234567`
- Email: `info@lqvisahub.com`
- Office location: `Office 12, Main Boulevard, Gulberg, Lahore, Pakistan`

## Lead Form

The contact form does not require a paid backend. It captures:

- Name
- Phone
- Destination country
- Visa type
- Message

On submit, it opens WhatsApp with a formatted inquiry message. The email fallback button prepares the same inquiry as a mailto email.

## Disclaimer

LQ VISA HUB provides professional guidance and documentation support. Visa approval is not guaranteed and is solely decided by the relevant embassy, consulate, immigration authority, or visa officer.
