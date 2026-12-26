# Ather Sayed — Portfolio

Personal portfolio site built from scratch with a custom "technical schematic" design system — steel/navy palette, hairline borders, monospace data readouts — instead of a templated UI kit.

**Live:** https://ather-portfolio-five.vercel.app/

## Stack

- React + TypeScript + Vite
- Tailwind CSS (custom design tokens, no component library)
- Formspree (contact form submission)

## Sections

- **Hero** — headline, photo and key figures
- **About** — capability breakdown (Full-Stack / Backend / Applied ML)
- **Experience** — AI Specialist intern at Memphis Tours (Oct 2026 –), plus the independent ML/full-stack specialization
- **Education** — chronological timeline (school → university → military service)
- **Projects** — STAR-format case studies in two groups. Group A, internship work at Memphis Tours (internal systems, status badge instead of demo/code links):
  - Momo Messenger AI Sales Assistant — ERP-verified pricing, reply price check, first-quotes review
  - Request Spam Detection — multilingual embeddings classifier, sealed test, fairness audit, shadow mode
  - SalesAI Draft Emails & Itinerary Offers — deterministic gate, code-built offers, model re-voices only
  Group B, personal projects (live, deployed):
  - [Agentic RAG Assistant](https://agentic-rag-assistant-one.vercel.app/) — cited retrieval and a LangGraph agent
  - [PizzaStore](https://pizza-store-frontend-ruby.vercel.app/) — XGBoost demand forecasting, natural-language queries
  - [FraudWatch AI](https://fraud-detection-system-t3tj.vercel.app/) — XGBoost + Isolation Forest fraud detection, ONNX-served
  - [Clinic System](https://clinic-system-wom6.vercel.app/) — role-based clinic management with AI-assisted tools
- **Skills** — categorized by Frontend / Backend / Databases / AI-ML / Auth & Security / DevOps
- **Certificates** — 19 certifications (IBM, DeepLearning.AI/Stanford, KodeKloud) with a lightbox viewer
- **Contact** — form (via Formspree) + direct links

## Theming

Two themes, toggled via a `data-theme` attribute on `<html>` (no React state, no flash-of-wrong-theme):

- `blueprint` (default) — dark navy "schematic" theme
- `diazo` — light "paper print" theme

Both share the same layout and components; only CSS custom properties in `index.css` change.

## Local development

```bash
npm install
npm run dev
```

````

Runs at `http://localhost:5173`.

```bash
npm run build    # production build to /dist
npm run preview  # preview the production build locally
```

## Project structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Education.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Certificates.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── NotFound.tsx
├── App.tsx
├── main.tsx
└── index.css        # design tokens (colors, fonts, both themes)
public/
├── ather-photo.jpg
├── certificates/     # cert-01.jpg – cert-19.jpg
├── favicon.svg
├── og-image.png
├── robots.txt
└── sitemap.xml
```

## Deployment

Deployed on Vercel. `vercel.json` rewrites all paths to `index.html` so client-side 404 handling works correctly for unknown routes.

## Contact

- Email: athersayed8@gmail.com
- LinkedIn: [linkedin.com/in/ather-sayed](https://www.linkedin.com/in/ather-sayed)
- GitHub: [github.com/ather8](https://github.com/ather8)
````
