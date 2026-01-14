# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website built with React, TypeScript, Vite, and Tailwind CSS. Deployed to GitHub Pages.

## Commands

```bash
npm run dev      # Start development server
npm run build    # TypeScript check + production build
npm run lint     # ESLint with zero-warnings policy
npm run preview  # Preview production build
```

## Architecture

Single-page React application with component hierarchy:
- `App.tsx` - Main component rendering personal info card
- `src/assets/` - SVG icon components (GithubIcon, LinkedInicon)

Styling uses Tailwind CSS utility classes with JetBrains Mono as the custom font.

## CI/CD

GitHub Actions workflow (`.github/workflows/deploy.yml`) automatically deploys to GitHub Pages on push to `master`. Build process runs TypeScript type-checking and linting before bundling.

## Code Quality

- TypeScript strict mode enabled
- ESLint enforces zero warnings
- React Hooks lint rules active
