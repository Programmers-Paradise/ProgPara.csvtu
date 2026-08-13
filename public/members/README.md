# PPTS Website — Members Image Directory

Place all team and council member photos in this folder (`/public/members/`).

---

## 📁 Recommended Naming Convention

Save your images using lower-case hyphenated or underscored names:

```
public/
  └── members/
      ├── alex_morgan.jpg
      ├── john_doe.png
      ├── yuvraj_gholap.jpg
      └── rupali_bagate.jpg
```

---

## 🌐 Image Formats & Specs

- **Supported Formats**: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`
- **Recommended Size**: Square aspect ratio (`1:1`) e.g., `400x400px` or `600x600px` for optimum sharpness and fast page load times.

---

## 💻 How to Reference in Code

In `lib/members.ts` or `components/TeamSection.tsx`, reference the image URL starting from `/members/`:

```typescript
{
  name: "Alex Morgan",
  role: "PPTS President",
  image: "/members/alex_morgan.jpg",
  linkedin: "https://linkedin.com/in/...",
  github: "https://github.com/..."
}
```

---

## ⚡ Fallback Support
If a photo fails to load or is not added yet, the website automatically falls back to an illustrated monogram avatar with the member's initials!
