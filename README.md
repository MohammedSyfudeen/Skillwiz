# SkillKwiz

A modern Next.js web application for **SkillKwiz** — *How much do you know?* — providing authenticated skill assessments, hiring workflows, educational blog content, and employer/candidate portals.

## Features

- **Home (`/`)**
  - Responsive fixed navigation bar with SkillKwiz logo, wordmark, and tagline
  - Full-width hero video section with CTA and animated globe graphic
  - 4-slide interactive banner carousel (`Skill Assessment`, `Hiring Simplified`, `Secure Testing Centers`, `The World's Largest Skill Assessment Library`)
  - **Authenticate Skills, Simplify Hiring** animated staggered image showcase
  - **Why Choose SkillKwiz?** feature cards with seamless background, globe animation, and hover effects
  - Client testimonials carousel
  - Interactive **Sign In / Sign Up** card (Candidate & Employer role toggle, password visibility toggle, inline validation, Google/Apple buttons)
- **About Us (`/about`)**
  - Vision, Mission, and Purpose cards
  - **Who We Are ?** section with responsive 3-column image grid
  - CEO profile section
  - Interactive video player with authentic SkillKwiz video thumbnail (`about_video_thumbnail.jpg`)
- **Blog (`/blog` & `/blog/[slug]`)**
  - Featured, secondary, and knowledge article grids with clickable hyperlinks to full article reader pages
  - Downloadable sample `.txt` topic resources on the featured blue subtitle links
- **Services (`/services`)**
  - Employee & Employer login/registration flow
  - **Schedule Assessment** form with dynamic employer info banner and **Thank You!** confirmation modal
  - **Employer Candidate List** with filtering and downloadable sample `.txt` candidate reports
  - Employer profile & assessment request views

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **UI:** [React 19](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/), [Lucide React](https://lucide.dev/), [Radix UI](https://www.radix-ui.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Language:** TypeScript

## Getting Started

### Prerequisites

- Node.js `v18+` (LTS recommended)
- npm or pnpm

### Installation

```bash
git clone https://github.com/MohammedSyfudeen/Skillwiz.git
cd Skillwiz
npm install --legacy-peer-deps
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npx tsc --noEmit
npm run build
npm run start
```

> **Windows PowerShell note:** If `npm.ps1` is blocked by execution policy, use `npm.cmd` and `npx.cmd` instead (e.g., `npm.cmd run build`).

## Project Structure

```text
├── app/
│   ├── about/page.tsx          # About Us page
│   ├── blog/
│   │   ├── page.tsx            # Blog listing page
│   │   └── [slug]/page.tsx     # Dynamic blog article reader
│   ├── services/page.tsx       # Employee & Employer services portal
│   ├── icon.png                # App favicon (Next.js App Router)
│   ├── layout.tsx              # Root layout with header & footer
│   └── page.tsx                # Home page
├── components/
│   ├── about-video-player.tsx
│   ├── authenticate-skills-section.tsx
│   ├── employer-candidate-list.tsx
│   ├── letter-carousel.tsx
│   ├── login-form.tsx
│   ├── login-section.tsx
│   ├── schedule-assessment.tsx
│   ├── site-footer.tsx
│   ├── site-header.tsx
│   ├── testimonials-section.tsx
│   └── why-choose-section.tsx
├── lib/
│   └── blog-articles.ts        # Structured blog article data & helpers
└── public/
    ├── favicon.ico             # Multi-size favicon fallback
    └── images/                 # Brand, homepage, about, blog & services media
```

## Deployment

This project is ready for deployment on [Vercel](https://vercel.com/). Push changes to the `main` branch on GitHub to trigger an automatic build and deployment:

```bash
git push origin main
```

## License

© 2026 SkillKwiz. All rights reserved.
