# Gallery Implementation Plan

## Overview

Added a masonry image gallery with lightbox to the personal portfolio site.

## Completed Work

### Package Updates
- React 18 → 19
- Vite 5 → 7
- TypeScript 5.2 → 5.9
- ESLint 8 → 9 (migrated to flat config)
- Tailwind CSS 3 → 4 (migrated to CSS-based config)

### Breaking Changes Handled
- ESLint: `.eslintrc.cjs` → `eslint.config.js` (flat config)
- Tailwind: `tailwind.config.js` removed, config moved to CSS `@theme`
- Tailwind: `border` class now requires explicit `border-solid border-slate-200`
- Removed autoprefixer (Tailwind v4 handles this)

### Gallery Implementation

**Architecture:**
- CSS `columns` for masonry layout (pure CSS, zero dependencies)
- Custom lightbox component with keyboard navigation
- Auto-import images via Vite's `import.meta.glob`

**Files Created:**
| File | Purpose |
|------|---------|
| `src/types/gallery.ts` | GalleryImage interface |
| `src/components/Gallery.tsx` | Masonry container with state management |
| `src/components/GalleryImage.tsx` | Thumbnail button component |
| `src/components/Lightbox.tsx` | Modal with prev/next/ESC navigation |
| `src/assets/gallery/index.ts` | Auto-imports images from folder |

**Files Modified:**
| File | Change |
|------|--------|
| `src/App.tsx` | Integrated Gallery, added scroll-snap layout |
| `src/index.css` | Changed to `min-height: 100vh` |
| `src/vite-env.d.ts` | Added image type declarations |
| `postcss.config.js` | Updated for Tailwind v4 (`@tailwindcss/postcss`) |

### Layout Features
- Two-section scroll-snap: info card → gallery
- Both sections centered in viewport
- Smooth snap transition on scroll
- Responsive columns: 2 on mobile, 3 on medium+

### Lightbox Features
- ESC to close
- Arrow keys for prev/next
- Click backdrop to close
- Hover zoom effect on thumbnails

## Usage

To add images, drop them into `src/assets/gallery/`. Supported formats:
- `.jpg`, `.jpeg`, `.png`, `.webp` (case-insensitive)

Images are auto-imported and sorted alphabetically. Alt text derived from filename.

## Commands

```bash
npm run dev      # Start development server
npm run build    # TypeScript check + production build
npm run lint     # ESLint with zero-warnings policy
npm run preview  # Preview production build
```
