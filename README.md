# Modern Personal Portfolio Website

A highly polished, responsive, and performance-optimized single-page portfolio website for **Nikita Saini - Software & AI Engineer & Blockchain Developer**.

## Tech Stack
*   **Framework:** React 18
*   **Build Tool:** Vite
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS (v3) + Custom CSS variables
*   **Animations:** Framer Motion
*   **Icons:** Lucide React

---

## Design System
*   **Background:** Deep dark black (`#0C0C0C`)
*   **Headlines:** Large chrome/silver text gradients
*   **Accents:** Vibrantly colored button gradients (Purple-Magenta-Orange)
*   **Card Styles:** Dark-on-dark components with subtle gray borders
*   **Typography:** Google Font **Kanit** for clean, readable readability
*   **Effects:** Stacked sticky project cards, custom infinite horizontal testimonial marquee

---

## Directory Structure

```text
Portfolio/
├── public/                 # Static assets (Favicons, etc.)
├── src/
│   ├── assets/             # Media and graphic resources
│   │   ├── avatar.png      # Pixar-style profile avatar
│   │   └── img/            # Snapshot files for projects
│   ├── components/         # Modular layout components
│   │   ├── AboutSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── SocialLinks.tsx
│   │   └── TestimonialsSection.tsx
│   ├── data/
│   │   └── portfolio.json  # Main content JSON database
│   ├── hooks/
│   │   └── usePortfolio.ts # Typed hook for data loading
│   ├── types/
│   │   └── portfolio.ts    # TypeScript type definitions
│   ├── App.tsx             # Main App layout assembler
│   ├── index.css           # Global CSS and animation classes
│   └── main.tsx            # DOM mounting point
├── package.json            # Node dependencies and build scripts
└── tailwind.config.js      # Tailwind style tokens
```

---

## Installation & Local Execution

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### 3. Build for Production
```bash
npm run build
```
Generates optimized and static output files inside the `dist/` directory, ready to deploy.

---

## Content Editing Instructions

All content is decoupled from components. To customize the text, project list, or social profiles, edit only the content in the database file:

👉 `src/data/portfolio.json`

### Data Architecture Fields
The database schema strictly adheres to these root fields:

1.  **`profile`**:
    *   `name`: Full display name.
    *   `shortName`: First name used in the hero headline greeting.
    *   `tagline`: Main hero hook line.
    *   `role` & `specialization`: Header and footer descriptions.
    *   `location`: City, Country text.
    *   `yearsOfExperience`: Years count badge.
    *   `bio`: Story block.
    *   `avatarSvg`: Relative asset location of your profile picture (e.g. `/src/assets/avatar.png`).
    *   `social`: Key-value pairs for `github`, `linkedin`, `instagram`, `email`, `phone`, `website`, `twitter`, `telegram`.
    *   *Note: Empty strings for any social profile will be dynamically hidden in the Hero and Footer.*

2.  **`skills.categories`**:
    *   Grouped sets of skills showing capability titles and list items.

3.  **`experience`**:
    *   Timeline rows containing `company`, `role`, `period`, `location`, `summary`, and a list of `highlights` (the frontend renders the first 3).

4.  **`projects`**:
    *   List of creations containing details: `id`, `title`, `subtitle`, `description`, `stack`, `role`, `year`, `link`, `image`, `highlight`.
    *   Setting `highlight: true` will pin the project to the top of the collection.
    *   Leaving `link` empty will automatically hide the **Live Project** button.
    *   If `image` is missing or fails to load, a dark overlay placeholder displays.

5.  **`testimonials`**:
    *   Client feedback: `id`, `quote`, `name`, `role`, `avatarColor`.

### Replacing the Avatar Image
To replace the avatar:
1. Copy your new image into `src/assets/avatar.png` (or update the filename).
2. Ensure `profile.avatarSvg` in `portfolio.json` matches the path.
