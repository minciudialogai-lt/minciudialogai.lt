# minciudialogai.lt

Static website for Minčių dialogai, built with Astro, React, and Tailwind CSS and hosted on GitHub Pages.

## Commands

```bash
npm install
npm run dev
npm run build
```

## Project Structure

```text
.github/workflows/deploy.yml     GitHub Pages build and deploy workflow
public/
  .well-known/security.txt       RFC 9116 security contact metadata
  .nojekyll                      Prevents Jekyll from ignoring dotfiles
  CNAME                          Custom domain for GitHub Pages
  accessibility.html             WCAG 2.2 Level AA statement (W3C WAI generator)
  favicon.png
  llms.txt                       LLM site summary
  logo.png
  logo-white.png                 White-background logo for dark mode
  robots.txt
  sitemap.xml
src/
  assets/                        Optimized local imagery
  components/                    Interactive React islands
  data/site.ts                   Centralized copy and structured content
  layouts/Layout.astro           Shared page layout and metadata
  pages/                         Static Astro routes
  styles/global.css              Theme tokens and base styles
```