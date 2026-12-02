# AKSHAY.DEV — Interactive Storytelling Portfolio

Scroll-driven personal portfolio for **Akshay Krishna A** (2025 B.Tech CSE Graduate, Co-Founder & Director at SETORA Private Limited, Full-Stack & AI Engineer).

## Features
- **5-Chapter Storytelling Flow** (`The Hook` → `The Origin` → `The Trenches` → `The Builds` → `The Arsenal` → `The Next Chapter`)
- **Recruiter Lens Switcher** (`Full Story`, `Software & AI Engineer`, `Product & Project Lead`, `Startup & Innovation`)
- **`Ctrl+K` / `⌘K` Command Palette** for instant navigation, project jump, lens switching, and resume download
- **Ask My Story Widget** — interactive recruiter Q&A assistant grounded in resume & project data
- **5-Axis Engineering Capability Radar** + scroll-triggered animated impact counters
- **Interactive Case Studies** with 4-stage visual architecture pipelines + live GitHub repo sync (`@AKSHAYKRISHNA012`)
- **1-Click PDF Resume Download** (`public/Akshay_Krishna_A_Resume.pdf`) + `#resume` interactive ATS preview modal
- **Dark Engineering / Daylight Recruiter Theme Toggle**

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

## Customization
- **Replace Resume PDF:** Drop your original PDF at `public/Akshay_Krishna_A_Resume.pdf` (same filename) to serve it directly on download.
- **Enable Direct Email Delivery:** Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY` from [web3forms.com](https://web3forms.com/).

## Deploy
- **Vercel:** Connect the repository — `vercel.json` is pre-configured.
- **GitHub Pages:** In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source. Then push to `main` or run the workflow manually; `.github/workflows/deploy.yml` builds and deploys `dist/` with the appropriate base path automatically.
