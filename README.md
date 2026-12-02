# BuzzDoc: AI Document Analysis

👉 Live: [buzzdoc.vercel.app](https://buzzdoc.vercel.app)

## What it does

BuzzDoc turns a long document into something you can study from. Upload a PDF, paste text, or scan a page, and BuzzDoc generates:

- **Summaries** of each section
- **Keywords** worth knowing
- **Explanations** of hard passages in simpler language
- **Practice questions** to test yourself
- **Notes** you can save and come back to

Every analysis is saved to your account so you can reopen it later.

## Who it's for

Students drowning in readings. The value is turning a 30-page PDF into a summary, a vocabulary list, and a self-quiz in one step, instead of an evening of highlighting.

## Context

I built BuzzDoc in 2021 and 2022, about a year before ChatGPT came out, using OpenAI's early GPT-3 APIs. At the time, "upload a document and ask AI about it" wasn't a normal product yet. I presented it at school as an applied AI project. It was also my first full SaaS: accounts, teams, a dashboard, and paid plans.

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| AI | OpenAI API (GPT-3 era) |
| Backend | Firebase Auth, Cloud Firestore, Cloud Functions |
| Payments | Stripe subscriptions |
| Content | Netlify CMS for the landing page and blog |
| Hosting | Vercel, Firebase Hosting |

It started from the open-source [Serverless SaaS Boilerplate](https://serverless.page/), which provided auth, teams, and billing. The document analysis features (PDF, text, and scanner flows, the analysis model in Firestore, and the AI tools) are what I built on top.

## Project structure

```
src/pages/pdf/analyze     PDF upload and analysis
src/pages/text/analyze    paste-text analysis
src/pages/scanner         scan a page
src/pages/saved           saved analyses
src/services/analysis.tsx Firestore reads and writes for analyses
functions/                Firebase Cloud Functions (Stripe webhooks, user setup)
```

## Running it locally

You need a Firebase project (Auth, Firestore, Functions), a Stripe account, and an OpenAI API key.

```bash
git clone https://github.com/fwara07/Buzzdoc-AI-Document-Analysis.git
cd Buzzdoc-AI-Document-Analysis
npm run install:initial   # installs root + functions, creates .env.local
# fill in .env.local with your Firebase, Stripe, and OpenAI keys
npm run dev
```

Then open http://localhost:3000.

## What I'd change today

- Move all AI calls to the server so no API key is exposed in the browser.
- Swap the GPT-3 prompts for a current model with structured output.
- Stream results as they are generated instead of waiting for the whole analysis.

## Author

Fanuel Wara · [Portfolio](https://fwara07.github.io/Fanuel-Portfolio/) · [GitHub](https://github.com/fwara07)
