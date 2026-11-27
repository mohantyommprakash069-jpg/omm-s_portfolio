# Omm Prakash Mohanty - Developer Portfolio Website

A modern, responsive, multi-page portfolio website for **Omm Prakash Mohanty**, B.Tech CSE (AI & ML) student at GIET University, Aspiring AI/ML Engineer, and Python Developer.

Built with **React.js (Vite)**, **Tailwind CSS**, **Lucide Icons**, and **React Router DOM**.

---

## 🚀 Quick Start — How to Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (included with Node.js)

### Step-by-Step Instructions

1. **Open your terminal / PowerShell** in the project directory:
   ```bash
   cd portfolio
   ```

2. **Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Open your browser and navigate to:
   ```
   http://localhost:5173
   ```
   *(Vite will display the local port in your terminal, usually `http://localhost:5173`)*

---

## 🏗️ Production Build & Preview

To create a minified production build and test it locally:

```bash
# 1. Build for production
npm run build

# 2. Preview the production build locally
npm run preview
```
Visit the preview URL (usually `http://localhost:4173`).

---

## 📄 Multi-Page Routes

This portfolio is built as a complete multi-page web application powered by **React Router DOM**:

| URL Route | Page Title | Key Highlights |
|---|---|---|
| `/` | **Home** | Animated typewriter hero, executive summary, featured projects highlights, credentials banner |
| `/about` | **About Me** | Engineering philosophy, 6 core areas of passion, values, personal narrative |
| `/skills` | **Technical Skills** | Categorized skill matrix, live search filter, verified competency badges |
| `/projects` | **Featured Projects** | 3 featured systems with problem/solution, tech tags, and **3 working interactive simulator demos** |
| `/education` | **Education** | GIET University B.Tech timeline (CGPA: 8.20), Higher Secondary (84.33%), High School (74.99%) |
| `/certificates`| **Certifications** | NPTEL IIT Kharagpur Elite (73%), Deloitte Simulations, CTTC training with credential modal |
| `/profiles` | **Coding Profiles** | GitHub, LinkedIn, LeetCode, HackerRank, Kaggle profile cards with branding |
| `/resume` | **Resume & CV** | ATS-compliant formatted resume, instant print to PDF, copy plain text, download actions |
| `/contact` | **Contact** | Direct contact channels, working contact form with validation, recruiter quick inquiry presets |

---

## 🛠️ Tech Stack & Architecture

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (with custom brand palette, animations, glassmorphism, responsive breakpoints)
- **Icons**: Lucide React + custom SVG brand icons for GitHub, LinkedIn, LeetCode, HackerRank, Kaggle
- **Routing**: React Router DOM (v6/v7)
- **Theme**: Dark Mode & Light Mode with automatic `localStorage` persistence

---

## 📁 Project Directory Structure

```
portfolio/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # React Router setup & global theme provider
    ├── index.css             # Tailwind base & custom glass classes
    ├── data/
    │   └── portfolioData.js  # Centralized portfolio data store
    ├── components/
    │   ├── Navbar.jsx        # Sticky navigation bar with NavLinks & theme toggle
    │   ├── Footer.jsx        # Global footer with quick links & social icons
    │   ├── Hero.jsx          # Animated hero with typewriter effect & avatar
    │   ├── BrandIcons.jsx    # SVG icons for GitHub, LinkedIn, LeetCode, etc.
    │   ├── ProjectDemoModal.jsx # Interactive simulator for all 3 projects
    │   ├── CertificateModal.jsx # Certificate verification view modal
    │   └── ScrollToTop.jsx   # Auto scroll-to-top on route change
    └── pages/
        ├── HomePage.jsx
        ├── AboutPage.jsx
        ├── SkillsPage.jsx
        ├── ProjectsPage.jsx
        ├── EducationPage.jsx
        ├── CertificatesPage.jsx
        ├── ProfilesPage.jsx
        ├── ResumePage.jsx
        └── ContactPage.jsx
```

---

## 🌐 Deployment to Vercel / Netlify

### Deploy on Vercel:
1. Push code to your GitHub repository: `https://github.com/mohantyommprakash069-jpg`
2. Import repository on [Vercel](https://vercel.com)
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. For client-side routing on Vercel, a `vercel.json` rewrite is included:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

---

## 👤 Author

**Omm Prakash Mohanty**  
- **Location**: Odisha, India  
- **University**: GIET University, Gunupur  
- **GitHub**: [github.com/mohantyommprakash069-jpg](https://github.com/mohantyommprakash069-jpg)  
- **Email**: `mohantyommprakash069@gmail.com`
