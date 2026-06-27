# Mr. Yogesh Bohare - Professional Portfolio

A clean, modern, and interactive personal portfolio website for **Mr. Yogesh Bohare**, Senior IT Infrastructure & AI Automation Leader. 

This portfolio showcases 18+ years of global IT management experience, certifications (PMP®, Azure AI, ScrumMaster, VMware, ITIL v4, FortiGate), enterprise projects, and technical proficiencies.

---

## 🚀 Key Features

*   **Custom Antigravity Grid Layout**: Responsive 12-column grid and Bento Grid layout for showcasing projects.
*   **3D Card Tilt Effects**: Interactive mouse-tracking depth transformations on project and profile cards.
*   **Light & Dark Theme Toggle**: Easily switches themes and persists user preference via `localStorage`.
*   **Animated Skill Tracks**: Visual progress indicators that fill up smoothly when scrolled into view.
*   **Filterable Certifications**: Instantly filter badges by Management/Agile vs. Technical/Cloud.
*   **Secure Contact Form**: Front-end validation with animated floating labels, loading states, and custom toast notifications.
*   **CI/CD Deployment Workflow**: Includes automatic GitHub Actions build and deploy setup.

---

## 🛠️ Tech Stack

*   **Core**: Semantic HTML5, Vanilla JavaScript (ES6+), Vanilla CSS3
*   **Build Tool**: [Vite](https://vitejs.dev/) (fast HMR dev server & optimized bundler)
*   **Icons**: Native vector SVGs (optimized for instant loading)
*   **Deployment**: GitHub Actions & GitHub Pages

---

## 💻 Local Development

Follow these steps to run the project locally on your machine:

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Start local development server**:
    ```bash
    npm run dev
    ```
    Open your browser and navigate to the address shown in the terminal (usually `http://localhost:3000`).

3.  **Compile production build**:
    ```bash
    npm run build
    ```
    This compiles the optimized production asset bundle into the `dist/` directory.

---

## 🌐 Deploying to GitHub Pages

This repository is pre-configured with a GitHub Actions workflow to build and deploy your portfolio automatically.

### Step-by-Step Setup:

1.  Create a new repository on GitHub (e.g., named `bohareyogesh.github.io` or `portfolio`).
2.  Push your local project code to the **`main`** branch on GitHub.
3.  On GitHub, go to your repository's **Settings** tab.
4.  Navigate to **Pages** in the left sidebar menu (under the "Code and automation" section).
5.  Under **Build and deployment** -> **Source**, select **GitHub Actions** from the dropdown menu (instead of "Deploy from a branch").
6.  The deployment workflow will trigger automatically on your next push, compiling your site and launching it live!

---

## 📁 File Structure

```text
├── .github/workflows/
│   └── deploy.yml          # GitHub Pages CI/CD Action
├── src/
│   ├── assets/
│   │   └── profile_photo.png # Generated professional avatar
│   ├── main.js             # Interaction engine & animations
│   └── style.css           # Custom CSS Grid & theme tokens
├── .gitignore              # Ignored files for clean Git tracking
├── index.html              # Core HTML structure
├── package.json            # Node project configuration
├── vite.config.js          # Vite server and path setup
└── README.md               # Project documentation
```
