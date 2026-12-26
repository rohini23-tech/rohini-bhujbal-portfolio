# Rohini Bhujbal — Personal Portfolio

A modern, responsive personal portfolio website built with **React**, **Vite**, and custom **modern CSS** featuring a deep obsidian/navy theme, neon purple/blue/cyan accents, glassmorphism cards, animated neural constellation particles, and smooth scroll interactions.

## Highlights

- **Animated Hero**: Typing role animation (`AI & DS Student`, `Python Developer`, `Aspiring Software Engineer`), bespoke holographic profile avatar placeholder, floating telemetry pills, and smooth CTAs.
- **Interactive Skills Showcase**: Category-filterable glass cards covering Python, HTML, CSS, JavaScript, SQL, Machine Learning, Pandas, NumPy, Scikit-learn, Streamlit, and GitHub.
- **Featured Project Showcase**: **AI Sentiment Analysis Dashboard** with an interactive browser simulation modal and downloadable CSV prediction history.
- **Honest Editable Sections**: Internship & Learning Journey, Education, and Certifications contain zero fabricated claims and can be customized from a single file.
- **Working Contact Form**: Client-side validation with accessible error states, copy-to-clipboard email button, and pre-filled `mailto:` launch.
- **Performance & SEO**: Semantic HTML, Open Graph/Twitter metadata, SVG monogram favicon, lazy-loaded project imagery, and `prefers-reduced-motion` support.

## Quick Customization

Edit **`src/data/portfolioData.js`** to update:

- Real profile photo (`PROFILE.avatarImage` — drop your image into `public/images/`)
- GitHub, LinkedIn, and Email links (`PROFILE.socials`, set `configured: true`)
- College/University name & graduation timeline (`EDUCATION`)
- Real internships/experience (`EXPERIENCE_SECTION.entries`)
- Certifications (`CERTIFICATIONS`)
- Project links (`PROJECTS` — set `githubConfigured: true` / `liveDemoConfigured: true`) and additional projects

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
