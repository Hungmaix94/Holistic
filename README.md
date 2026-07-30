# Aus Holistic VN

This repository contains the codebase for the Aus Holistic VN project, which consists of two main components:
1. **Landing Page** (Next.js)
2. **Backend API** (Strapi)

---

## 🚀 Getting Started

Follow the instructions below to set up both the landing page and the Strapi backend on your local machine.

### Prerequisites

- Node.js (v20 or higher)
- npm or yarn

---

## 1. Strapi Setup

The `strapi` folder contains the headless CMS and API.

### Installation

1. Navigate to the `strapi` directory:
   ```bash
   cd strapi
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```

### Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Update the `.env` file with your database credentials and secret keys. If you are using Supabase Postgres, ensure `DATABASE_SSL=true`.

### Running Locally

Start the Strapi development server:
```bash
npm run dev
```
The Strapi admin panel will be available at [http://localhost:1337/admin](http://localhost:1337/admin).

---

## 2. Landing Page Setup

The `landingpage` folder contains the Next.js frontend application.

### Installation

1. Navigate to the `landingpage` directory:
   ```bash
   cd landingpage
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```

### Environment Variables

**For Development:**
1. Copy the `.env.example` file to create a local development environment file:
   ```bash
   cp .env.example .env.local
   ```
2. Update `.env.local` with your development values (e.g., pointing to your local Strapi instance or staging API).

**For Production / Deployment:**
1. You must create an `.env.production` file for production builds:
   ```bash
   cp .env.example .env.production
   ```
2. Ensure you configure `.env.production` with your live production variables before deploying.

### Running Locally

Start the Next.js development server:
```bash
npm run dev
```
The landing page will be available at [http://localhost:3000](http://localhost:3000).

---

## 🔧 Husky Pre-Commit Hooks

This project is configured as a monorepo utilizing Husky at the root. 

When you run `git commit`, Husky will automatically run `lint-staged`. It smartly detects which files are staged in either the `landingpage` or `strapi` directories, and it will run the appropriate linters and formatters (`eslint` and `prettier`) on those files before allowing the commit.

Ensure you have run `npm install` at the **root** of the repository so Husky is properly initialized.
