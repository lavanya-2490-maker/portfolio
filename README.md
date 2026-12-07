# Lavanya Rachabattuni — Developer Portfolio

A modern, animated personal portfolio built with **React + Vite** and **Lucide React**.

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal (for example `http://localhost:5173`).

## Easy Customization Guide

Most edits only require changing **`src/data/portfolioData.js`**:

1. **Profile Photo**: Replace `src/assets/profile-portrait.jpg` with a new photo (or update the import at the top of `src/data/portfolioData.js`).
2. **Resume PDF**: Drop your PDF file at `public/resume/Lavanya_Rachabattuni_Resume.pdf`. The **Download Resume** button detects it automatically.
3. **Project GitHub & Demo Links**: Inside `projects` in `src/data/portfolioData.js`, replace `githubUrl: null` / `liveUrl: null` with your actual URLs.
4. **Certificates**: Inside `certifications` in `src/data/portfolioData.js`, add `imageUrl` (e.g., `/certs/sql.png`) or `verificationUrl`.
5. **Contact Form (Optional Direct Inbox Delivery)**: Create a free form at [Formspree](https://formspree.io) and paste your endpoint URL into `contactConfig.formspreeEndpoint` in `src/data/portfolioData.js`. Until configured, the form opens a pre-filled email draft via `mailto:`.

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub & Vercel

1. Initialize Git and push this `lavanya-portfolio` folder to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com) with GitHub, click **Add New Project**, select your repository, keep Framework Preset as **Vite** (`npm run build`, output `dist`), and click **Deploy**.
