# PPTS Website — Image Optimization & Guidelines Standard

To maintain fast website load times and high Core Web Vitals, all image assets added to this repository must follow the standard build-time optimization guidelines.

---

## 🚀 Quick Start: Adding New Photos

Whenever you add new photos to the website:

1. **Place Photos in the Target Folder**:
   - Gallery photos: `public/gallery/`
   - Member profile photos: `public/members/`
   - Backgrounds & logos: `public/`

2. **Run the Build-Time Optimizer**:
   ```bash
   npm run optimize-images
   ```
   *Note: This command also runs automatically during `npm run build` via `prebuild`.*

3. **Update Data Files**:
   - Gallery data: `data/gallery.json`
   - Member data: `data/members.json` or `data/clubs.json`

---

## 🛠️ Automated Optimization Mechanics

The build-time optimization script (`scripts/optimize-images.mjs`):
- **Resizes oversized photos**: Automatically downscales photos wider than 1920px (for gallery) or 800px (for avatars).
- **Compresses files**: Uses `sharp` with `mozjpeg` (quality: 82, progressive) and PNG palette compression.
- **Preserves Filenames**: Keeps original file paths and extensions intact so JSON references never break.

---

## 📱 Frontend Component Standards

When using images in React/Next.js components:

1. **Lazy Loading**: Use `loading="lazy"` and `decoding="async"` on images below the fold.
2. **Skeleton Loading Shimmers**: Use a placeholder background (`bg-[#1A1729] animate-pulse`) with smooth opacity transitions (`transition-opacity duration-300`) to eliminate cumulative layout shifts (CLS).
