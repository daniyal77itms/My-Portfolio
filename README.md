# Daniyal Ahmed — Full Stack Developer Portfolio

A modern, responsive, static-exported developer portfolio built with **Next.js (Pages Router)**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**. Designed with an obsidian/deep-navy glassmorphic aesthetic, accessible motion controls, centralized content data, **Docker + Nginx** containerization for Ubuntu Linux, and **GitHub Pages** subpath compatibility.

---

## Tech Stack

- **Framework:** Next.js 15 (`output: 'export'` static build)
- **UI & Styling:** React 18, Tailwind CSS 3, CSS3 Glassmorphism
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React & custom SVG technology icons
- **Container Hosting:** Docker multi-stage build + Nginx 1.27 Alpine
- **Static Hosting:** GitHub Pages (root or `/repo-name` subpath via `NEXT_PUBLIC_BASE_PATH`)

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD workflow
├── public/
│   ├── .nojekyll                  # Ensures _next/ assets are served on GitHub Pages
│   ├── favicon.svg
│   └── images/                    # OG preview & lazy-loaded SVG project thumbnails
├── scripts/
│   └── build-gh-pages.mjs         # Cross-platform subpath build helper
├── src/
│   ├── animations/variants.js     # Reusable Framer Motion variants & easing
│   ├── assets/techIcons.jsx       # Custom technology SVG icon components
│   ├── components/
│   │   ├── common/                # CustomCursor, LoadingScreen, MagneticButton, ScrollProgress, SectionHeading
│   │   ├── layout/                # Navbar, Footer
│   │   └── sections/              # Hero, About, Skills, Services, Projects, Experience, Education, Contact
│   ├── data/                      # Centralized editable portfolio content
│   │   ├── experience.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   ├── services.js
│   │   └── skills.js
│   ├── pages/                     # _app.js, _document.js, index.js
│   ├── styles/globals.css         # Design tokens, scrollbars, glass utilities
│   └── utils/basePath.js          # Asset path helper for root & subpath hosting
├── Dockerfile                     # Multi-stage Node -> Nginx container
├── nginx.conf                     # Nginx static server configuration
├── next.config.mjs                # Static export & dynamic basePath configuration
└── package.json
```

---

## Local Development

### Prerequisites
- Node.js **18+** (tested on Node.js 24)
- npm **9+**

### 1. Install dependencies
```bash
npm install
```

### 2. Start the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Production Static Build

### Root deployment (Docker, Nginx, Vercel, Netlify, or custom domain)
```bash
npm run build
```
This outputs a completely static website inside the `out/` directory.

To preview the static `out/` folder locally:
```bash
npx serve out
```

### GitHub Pages Subpath Build (e.g. `https://<username>.github.io/MY_Portfolio/`)
```bash
npm run build:gh-pages
```
Or explicitly pass any repository subpath:
```bash
# Linux / macOS
NEXT_PUBLIC_BASE_PATH=/your-repo-name npm run build

# Windows PowerShell
$env:NEXT_PUBLIC_BASE_PATH="/your-repo-name"; npm run build
```

---

## Docker Deployment (Ubuntu Linux & Local)

This project includes a multi-stage `Dockerfile` and `nginx.conf` tuned for serving the static `out/` build cleanly on Ubuntu Linux.

### 1. Build the Docker image
```bash
docker build -t daniyal-portfolio:latest .
```

### 2. Run the container
```bash
docker run -d --name daniyal-portfolio -p 8080:80 --restart unless-stopped daniyal-portfolio:latest
```
Access the running site at `http://localhost:8080` (or `http://<ubuntu-server-ip>:8080`).

### 3. Stop / Remove the container
```bash
docker stop daniyal-portfolio
docker rm daniyal-portfolio
```

---

## GitHub Pages Deployment

1. Push this repository to GitHub (default branch `main`).
2. In your GitHub repository, navigate to **Settings -> Pages**.
3. Under **Build and deployment -> Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` automatically detects your repository's `base_path`, builds the static export into `out/`, ensures `.nojekyll` is present, and deploys to GitHub Pages.

---

## Customizing Portfolio Content

All personal data, placeholder projects, social links, and contact settings are centralized inside `src/data/`:

- `src/data/profile.js`: Name, hero phrases, About Me text & stats, Education (`MAJU`), social URLs, and contact settings (`recipientEmail`, optional `formEndpoint`).
- `src/data/skills.js`: Skill categories and technology items.
- `src/data/services.js`: Service offerings and bullet points.
- `src/data/projects.js`: Project categories, descriptions, tech stacks, thumbnails, `liveUrl`, and `githubUrl`.
- `src/data/experience.js`: Timeline roles and highlights.

### Enabling Live Email Delivery (Optional)
By default, `formEndpoint` in `src/data/profile.js` is `null` so the static site never falsely claims an email was sent. After validating input, it provides one-click **Open in Email App** (`mailto:`) and **Copy Message** actions. To enable direct form submissions without a backend server, create an endpoint on Formspree or Web3Forms and set `formEndpoint` in `src/data/profile.js`.
