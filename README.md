# Dinesh Reddy Chada | Data Analyst Portfolio

Personal portfolio website for **Dinesh Reddy Chada** — a Computer Science and Engineering (Data Science) graduate (`CMR Technical Campus`, `2026`, `CGPA: 7.85`) focused on Data Analytics, Business Intelligence, and Machine Learning.

---

## Features

- **3D Interactive Profile & Skills Showcase:** Layered 3D tilt showcase featuring your `DR` monogram (with optional headshot slot), role, degree/CGPA, and core analytics tools (`Python`, `SQL`, `MySQL`, `Power BI`, `Tableau`, `Microsoft Excel`, `Data Analysis`, `Random Forest`, `RNN`, `LSTM`) with cursor-reactive specular glow and `prefers-reduced-motion` support.
- **Cursor Moving Glow & 3D Tilt Cards:** Lightweight `requestAnimationFrame` pointer-tracking glow and `perspective(1000px)` 3D card tilt across About, Skills, Projects, Education, and Contact.
- **Sticky Navigation & Scroll Spy:** Desktop and mobile navigation with personal `DR` monogram, active section indicator, smooth scrolling, `Escape`-key menu dismissal, and Resume download integration.
- **Editorial Case Studies:** Dedicated case study pages (`/projects/crop-yield-prediction` and `/projects/urban-road-extraction`) with SPA refresh support for Vercel, Netlify, and GitHub Pages.
- **Centralized Configuration:** All personal details, skills, education, certifications, social links, and project records live in `src/data/profile.js` and `src/data/projects.js`.

---

## Tech Stack

- **Frontend:** React 18, Vite 5
- **Styling & Motion:** Tailwind CSS, Framer Motion
- **Icons:** Lucide React & custom SVG tool brand marks

---

## Folder Structure

```text
portfolio/
├── public/
│   ├── images/            # Project cover visuals
│   ├── resume/            # Place Dinesh_Reddy_Chada_Resume.pdf here
│   ├── 404.html           # GitHub Pages SPA route fallback
│   ├── _redirects         # Netlify SPA fallback
│   ├── favicon.svg        # Custom DR favicon
│   └── robots.txt
├── src/
│   ├── assets/            # Procedural Earth texture generator
│   ├── components/        # Modular UI & 3D components
│   ├── data/              # profile.js & projects.js
│   ├── styles/            # Global CSS & accessibility focus styles
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.ts
├── vercel.json            # Vercel SPA rewrite configuration
└── vite.config.ts
```

---

## Local Development

### Prerequisites
- Node.js `>= 18.18.0` and npm `>= 9`

### Installation & Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run TypeScript check (checkJs: false, allows JSX)
npm run typecheck

# Create production build (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## Adding Your Resume PDF

1. Place your resume file at `public/resume/Dinesh_Reddy_Chada_Resume.pdf`.
2. Set `resume.available: true` in `src/data/profile.js`.

---

## Deployment

### Vercel (Recommended)
1. Import the `portfolio` folder as a project in Vercel.
2. Configure build settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is already included so direct navigation and refreshes on `/projects/*` routes work cleanly.

### GitHub Pages
- If deploying to a project subpath (`https://<username>.github.io/<repo-name>/`), build with:
  ```bash
  VITE_BASE_PATH=/<repo-name>/ npm run build
  ```
- `public/404.html` and the route restoration script in `index.html` are pre-configured for SPA refreshes.

---

## Connect

- **Email:** [dineshreddychadaofficial@gmail.com](mailto:dineshreddychadaofficial@gmail.com)
- **GitHub:** [github.com/chadadineshreddy-bit](https://github.com/chadadineshreddy-bit)
- **LinkedIn:** [linkedin.com/in/dineshreddy04](https://www.linkedin.com/in/dineshreddy04/)
