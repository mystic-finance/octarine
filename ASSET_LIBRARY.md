# Octarine Asset Library

This document provides an overview of all brand assets available for Octarine.

## Logo Files

### Location
All logo files are located in the `/public` directory:
- `octarine-logo.png` - Primary logo (icon)
- `octarine-logo-main.png` - Full logo with wordmark

### Usage
```jsx
// Icon only
<Image src="/octarine-logo.png" alt="Octarine" width={32} height={32} />

// Full logo
<Image src="/octarine-logo-main.png" alt="Octarine Finance" width={120} height={32} />
```

## Social Media Assets

### Twitter/X Templates

**Profile Setup**
- Profile Picture: Use `/public/octarine-logo.png` (circular icon)
- Header: Use gradient background `#4AABFF` → `#B8DEFF`
- Bio: "Decentralized lending protocol. Secure. Transparent. Efficient. 🔷"

**Post Templates**
Standard tweet graphics should use:
- Background: Blue gradient
- Logo: Top-left corner (white version)
- Headline: Bold, white text
- Body: Regular weight, white text
- Size: 1200x675px

### Discord Assets

**Server Setup**
- Server Icon: 512x512px square logo on white background
- Banner: Blue gradient with "Octarine Finance" wordmark
- Welcome Channel: Use gradient background with community guidelines

## Marketing Materials

### Email Signatures
```
[Your Name]
[Your Role]
Octarine Finance

🌐 octarine.finance
🐦 @octarinefi
```

### Presentation Templates
- Title slide: Full gradient background
- Content slides: White with blue accents
- Data visualization: Use approved color palette

## Color Codes Quick Reference

```css
/* Primary Colors */
--octarine-blue: #4AABFF;
--sky-blue: #6BBFFF;
--light-blue: #B8DEFF;

/* Accent Colors */
--indigo: #6366F1;
--purple: #A855F7;

/* Gradient */
background: linear-gradient(to right, #4AABFF, #6BBFFF, #B8DEFF);
```

## Typography

```css
/* Fonts */
--font-sans: 'Geist', sans-serif;
--font-mono: 'Geist Mono', monospace;

/* Sizes */
--text-xs: 12px;
--text-sm: 14px;
--text-base: 16px;
--text-lg: 18px;
--text-xl: 20px;
--text-2xl: 24px;
--text-3xl: 30px;
--text-4xl: 36px;
```

## Component Examples

### Button Styles
See `components/navbar.tsx`, `components/hero-section.tsx`, and `components/liquidation-section.tsx` for implementation examples.

### Card Styles
See `components/swap-card.tsx` for card component implementation.

### Modal Styles
See `components/waitlist-modal.tsx` for modal implementation.

---

For additional assets or custom requests, please refer to `BRAND_GUIDELINES.md` or contact the brand team.
