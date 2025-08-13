# 🚀 Daksha-UI

Daksha-UI is a schema-first UI project built on top of **AstroWind**, a free and open-source template powered by **[Astro 5.0](https://astro.build/)** and **[Tailwind CSS](https://tailwindcss.com/)**.  
This project is intended to be deployed on **Firebase Hosting** for fast, secure, and scalable delivery.

---

## 📦 Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** (v18 or later recommended) → [Download Node.js](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Firebase CLI** → Install via `npm install -g firebase-tools`
- A **Firebase project** → Create one at [Firebase Console](https://console.firebase.google.com/)

---

## ⚙️ Project Structure

Inside the project, you'll see the following folders and files:

```
/
├── public/
│   ├── _headers
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── favicons/
│   │   ├── images/
│   │   └── styles/
│   │       └── tailwind.css
│   ├── components/
│   │   ├── blog/
│   │   ├── common/
│   │   ├── ui/
│   │   ├── widgets/
│   │   │   ├── Header.astro
│   │   │   └── ...
│   │   ├── CustomStyles.astro
│   │   ├── Favicons.astro
│   │   └── Logo.astro
│   ├── content/
│   │   ├── post/
│   │   │   ├── post-slug-1.md
│   │   │   ├── post-slug-2.mdx
│   │   │   └── ...
│   │   └-- config.ts
│   ├── layouts/
│   │   ├── Layout.astro
│   │   ├── MarkdownLayout.astro
│   │   └── PageLayout.astro
│   ├── pages/
│   │   ├── [...blog]/
│   │   │   ├── [category]/
│   │   │   ├── [tag]/
│   │   │   ├── [...page].astro
│   │   │   └── index.astro
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   ├-- rss.xml.ts
│   │   └── ...
│   ├── utils/
│   ├── config.yaml
│   └── navigation.js
├── package.json
├── astro.config.ts
└── ...
```

Astro routes are automatically generated from `.astro` and `.md` files in `src/pages/`.

---

## 🛠️ Development Commands

Run these from the root of the project:

| Command             | Description                                                 |
| ------------------- | ----------------------------------------------------------- |
| `npm install`       | Install all dependencies                                    |
| `npm run dev`       | Start local dev server at `http://localhost:4321`           |
| `npm run build`     | Build production site to `./dist/`                          |
| `npm run preview`   | Preview the production build locally                        |
| `npm run check`     | Type-check and lint the project                             |
| `npm run fix`       | Auto-format code with Prettier and ESLint                   |
| `npm run astro ...` | Run Astro CLI commands (`astro add`, `astro preview`, etc.) |

---

## 🚀 Quick Start: Deploy to Firebase Hosting

This project is designed to be deployed on **Firebase Hosting**. Follow these steps:

### 1. Install Firebase CLI (if not already installed)

```bash
npm install -g firebase-tools

```

### Login to Firebase

```bash
firebase login
```

### Initialize Firebase Hosting: In the project root, run the Firebase initialization command.

```bash
firebase init
```

Firebase will upload your site's contents from the dist folder to your Firebase Hosting project.
Once the deployment is complete, the terminal will provide a Hosting URL where your site is live and can be viewed.

### Deploy the Site

```bash
firebase deploy
```

⚙️ Configuration
Site-wide settings are managed in:
Basic configuration file: `./src/config.yaml`
