# Mohan M – Portfolio website

Built with **Vue 3**, **Tailwind CSS 4** and **Vite**.

## Run it on your computer

You need Node.js 20 or newer (https://nodejs.org).

```bash
npm install      # first time only
npm run dev      # opens a live preview at http://localhost:5173
```

## Edit the content

All text, numbers, projects and skills are in `src/data/content.js`.
Change the text there and the page updates; you don't need to touch the layout files.

To replace the resume, put the new PDF in `public/` with the name `Mohan_M_Resume.pdf`.

## Project structure

```
src/
  App.vue                     page order
  style.css                   Tailwind setup, colours, light/dark theme
  data/content.js             all website text
  data/colors.js              colour names used in content.js
  components/
    NavBar.vue                top menu (with mobile menu)
    HeroSection.vue           intro, profile card, results
    ServicesSection.vue       "What I do"
    MetroMap.vue              systems map
    ExperienceSection.vue     work history
    ProjectsSection.vue       projects with filter
    ChallengesSection.vue     tough problems solved
    SkillsSection.vue         skills
    ContactSection.vue        contact details
public/
  Mohan_M_Resume.pdf          downloadable resume
```

## Put it on your domain

```bash
npm run build
```

This creates a `dist/` folder. Upload **everything inside `dist/`** to your hosting:

- **Hostinger / GoDaddy (cPanel):** open File Manager, go to `public_html`, and upload the contents of `dist/`.
- **Netlify:** drag the `dist/` folder onto https://app.netlify.com/drop, then add your domain in Site settings → Domains.
- **Vercel:** import the project from GitHub. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`). Then add your domain under Settings → Domains.

A ready-built copy is already included in `dist/`, so you can upload it straight away.
