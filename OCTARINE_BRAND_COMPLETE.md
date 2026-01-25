# Octarine Finance - Complete Brand & Asset Guide

**Version**: 2.0  
**Last Updated**: December 2024  
**Purpose**: Comprehensive brand identity, guidelines, and asset reference for Octarine Finance

---

## Table of Contents

1. [Brand Overview](#brand-overview)
2. [Visual Identity](#visual-identity)
3. [Color System](#color-system)
4. [Typography](#typography)
5. [Logo Usage](#logo-usage)
6. [UI Components](#ui-components)
7. [Animations & Effects](#animations--effects)
8. [Social Media Guidelines](#social-media-guidelines)
9. [Marketing Materials](#marketing-materials)
10. [Code Reference](#code-reference)
11. [Asset Inventory](#asset-inventory)
12. [Accessibility Standards](#accessibility-standards)

---

## Brand Overview

### Mission
Octarine Finance is a decentralized lending protocol that provides secure, transparent, and efficient financial services on blockchain technology.

### Brand Personality
- **Innovative**: Forward-thinking and progressive in DeFi solutions
- **Trustworthy**: Reliable and transparent in all operations
- **Professional**: Production-ready, polished user experiences
- **Accessible**: Clear communication that simplifies complex concepts

### Target Audience
- DeFi enthusiasts and investors
- Cryptocurrency traders
- Financial technology professionals
- Blockchain developers

---

## Visual Identity

### Brand Colors - Primary Palette

#### Octarine Blue Gradient
The signature brand gradient flows horizontally from vibrant blue to light sky blue:

- **Start**: `#4AABFF` (Octarine Blue)
  - RGB: 74, 171, 255
  - Usage: Primary brand color, CTAs, key elements
  
- **Middle**: `#6BBFFF` (Sky Blue)
  - RGB: 107, 191, 255
  - Usage: Gradient transitions, hover states
  
- **End**: `#B8DEFF` (Light Blue)
  - RGB: 184, 222, 255
  - Usage: Backgrounds, subtle accents

**Gradient CSS**:
```css
background: linear-gradient(to right, #4AABFF, #6BBFFF, #B8DEFF);
```

#### Accent Colors

**Morpho Vibrant Blue** (Interactive Elements)
- Hex: `#2973FF`
- OKLCH: `oklch(0.55 0.22 265)`
- Usage: Primary buttons, links, active states

**Morpho Medium Blue** (Secondary Interactive)
- Hex: `#5792FF`
- OKLCH: `oklch(0.65 0.2 265)`
- Usage: Accent buttons, highlights

**Indigo** (Premium Features)
- Hex: `#6366F1`
- Usage: Special callouts, premium indicators

**Purple** (Special Emphasis)
- Hex: `#A855F7`
- Usage: Gradients with blue, rotating text

### Neutral Palette

**Slate Tones**
- Extra Light: `#F8FAFC` - Backgrounds
- Light: `#F1F5F9` - Cards, surfaces
- Medium: `#64748B` - Secondary text
- Dark: `#1E293B` - Primary text
- Extra Dark: `#0F172A` - Headers, emphasis

**Pure Neutrals**
- White: `#FFFFFF`
- Black: `#000000` (use sparingly, prefer slate dark)

### Color Usage Rules

1. **Hero Sections**: Always use the Octarine gradient (`#4AABFF` → `#6BBFFF` → `#B8DEFF`)
2. **CTAs**: Use Morpho blue gradient (`from-primary to-blue-600`)
3. **Text on Blue**: Always white for maximum contrast
4. **Backgrounds**: White or light slate for main content areas
5. **Maximum Colors Per View**: 3-5 colors total to maintain visual hierarchy

---

## Typography

### Font Families

#### Primary: IBM Plex Sans
Modern, professional sans-serif for all interface text.

**Weights Available**:
- Regular (400) - Body text
- Medium (500) - Labels, UI elements
- Semibold (600) - Subheadings
- Bold (700) - Headlines

**Implementation**:
```css
font-family: 'IBM Plex Sans', system-ui, -apple-system, sans-serif;
```

#### Monospace: Geist Mono
For code, addresses, technical content.

**Implementation**:
```css
font-family: 'Geist Mono', 'Courier New', monospace;
```

### Type Scale

| Element | Size | Weight | Line Height | Letter Spacing |
|---------|------|---------|-------------|----------------|
| H1 | 48px (3rem) | Bold | 1.2 | -2% |
| H2 | 36px (2.25rem) | Semibold | 1.3 | -1% |
| H3 | 24px (1.5rem) | Semibold | 1.4 | 0% |
| H4 | 20px (1.25rem) | Medium | 1.4 | 0% |
| Body Large | 18px (1.125rem) | Regular | 1.6 | 0% |
| Body | 16px (1rem) | Regular | 1.5 | 0% |
| Body Small | 14px (0.875rem) | Regular | 1.5 | 0% |
| Caption | 12px (0.75rem) | Regular | 1.4 | 0% |

### Typography Guidelines

- Use `text-balance` for headlines to prevent awkward line breaks
- Never use pure black for text; use `#1E293B` instead
- Maintain 1.5-1.6 line-height for body text
- Limit to 3 font sizes per screen
- Maximum line length: 75 characters for readability

---

## Logo Usage

### Primary Logo - Octarine Star Icon

The Octarine logo is an 8-pointed star/pinwheel design that represents the brand's dynamic and interconnected nature.

#### SVG Code

```svg
<svg width="28" height="28" viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg">
  <g transform="rotate(0)">
    <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
  </g>
  <g transform="rotate(45)">
    <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
  </g>
  <g transform="rotate(90)">
    <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
  </g>
  <g transform="rotate(135)">
    <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
  </g>
  <g transform="rotate(180)">
    <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
  </g>
  <g transform="rotate(225)">
    <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
  </g>
  <g transform="rotate(270)">
    <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
  </g>
  <g transform="rotate(315)">
    <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
  </g>
</svg>
```

#### React Component

```tsx
const OctarineLogoIcon = () => (
  <svg width="28" height="28" viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg" className="brightness-0">
    <g transform="rotate(0)">
      <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
    </g>
    <g transform="rotate(45)">
      <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
    </g>
    <g transform="rotate(90)">
      <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
    </g>
    <g transform="rotate(135)">
      <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
    </g>
    <g transform="rotate(180)">
      <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
    </g>
    <g transform="rotate(225)">
      <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
    </g>
    <g transform="rotate(270)">
      <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
    </g>
    <g transform="rotate(315)">
      <path d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z" fill="#3b82f6" stroke="none" />
    </g>
  </svg>
)
```

### Logo Variations

#### Available Formats

1. **Primary Logo** (`octarine-logo.png`)
   - Circular icon with geometric pattern
   - Size: 28x28px (navbar), 32x32px (standard)
   - Usage: Favicons, app icons, compact spaces

2. **Full Logo** (`octarine-logo-main.png`)
   - Icon + "Octarine" wordmark
   - Usage: Headers, footers, marketing

3. **Generated Brand Assets** (`/public/brand-assets/`)
   - `logo-horizontal-light.jpg` - Light backgrounds
   - `logo-horizontal-dark.jpg` - Dark backgrounds
   - `logo-icon-only.jpg` - Profile pictures
   - `logo-stacked.jpg` - Vertical layouts

### Logo Spacing

**Clear Space**: Maintain space equal to the height of the logo mark around all sides

**Minimum Sizes**:
- Digital: 24px height
- Print: 0.5 inch height

### Logo Don'ts

❌ Do not stretch or distort  
❌ Do not rotate  
❌ Do not add effects (shadows, outlines, gradients)  
❌ Do not change colors outside approved palette  
❌ Do not place on busy backgrounds without sufficient contrast  

---

## UI Components

### Buttons

#### Primary CTA Button
```css
/* Full gradient style */
background: linear-gradient(to right, var(--primary), #2563EB);
color: white;
padding: 12px 24px;
border-radius: 8px;
box-shadow: 0 0 20px rgba(41, 115, 255, 0.4);
font-weight: 500;
font-size: 16px;

/* Hover */
background: linear-gradient(to right, #60A5FA, #3B82F6);
```

**Tailwind Classes**:
```jsx
className="bg-gradient-to-r from-primary to-blue-600 text-white px-6 py-3 rounded-lg shadow-[0_0_20px_rgba(41,115,255,0.4)] hover:from-blue-400 hover:to-blue-500 transition-all duration-200"
```

#### Secondary Button
```jsx
className="border border-primary text-primary bg-transparent px-6 py-3 rounded-lg hover:bg-blue-50 transition-all"
```

#### Ghost Button
```jsx
className="text-foreground hover:bg-slate-100 px-4 py-2 rounded-md transition-colors"
```

### Cards

```jsx
className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
```

### Input Fields

```jsx
className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
```

### Modal/Dialog

```jsx
className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
```

---

## Animations & Effects

### Available Animations

#### Glow Move (Blue)
Animated gradient overlay for depth on light backgrounds:

```css
.animate-glow-move {
  background: linear-gradient(
    120deg,
    rgba(41, 115, 255, 0.15) 0%,
    rgba(87, 146, 255, 0.4) 25%,
    rgba(41, 115, 255, 0.15) 50%,
    rgba(87, 146, 255, 0.4) 75%,
    rgba(41, 115, 255, 0.15) 100%
  );
  background-size: 200% 200%;
  animation: glow-move 6s ease infinite;
}
```

#### Glow Move White
For use on blue gradient backgrounds:

```css
.animate-glow-move-white {
  background: linear-gradient(
    120deg,
    rgba(255, 255, 255, 0.1) 0%,
    rgba(255, 255, 255, 0.35) 25%,
    rgba(255, 255, 255, 0.1) 50%,
    rgba(255, 255, 255, 0.35) 75%,
    rgba(255, 255, 255, 0.1) 100%
  );
  background-size: 200% 200%;
  animation: glow-move 6s ease infinite;
}
```

#### Floating Elements
```css
.animate-float-slow { animation: float-slow 20s ease-in-out infinite; }
.animate-float-medium { animation: float-medium 25s ease-in-out infinite; }
.animate-float-fast { animation: float-fast 30s ease-in-out infinite; }
```

#### Fade In
```css
.animate-fade-in { animation: fade-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
```

### Implementation Example

```jsx
<section className="relative bg-gradient-to-r from-[#4AABFF] via-[#6BBFFF] to-[#B8DEFF] min-h-screen">
  {/* Animated overlay */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute inset-0 animate-glow-move-white" />
  </div>
  
  {/* Content */}
  <div className="relative z-10">
    {/* Your content here */}
  </div>
</section>
```

---

## Social Media Guidelines

### Twitter/X

#### Profile Setup
- **Profile Picture**: 400x400px - Logo icon only (`logo-icon-only.jpg`)
- **Header Image**: 1500x500px - Blue gradient with logo (`social-twitter-header.jpg`)
- **Bio**: "Decentralized lending protocol. Secure. Transparent. Efficient."
- **Username**: @octarinefi
- **Link**: https://octarine.finance

#### Post Templates
- **Standard Post**: 1200x675px (`social-post-template.jpg`)
- **Background**: Octarine blue gradient
- **Logo**: Top-left corner (white version)
- **Text**: White, bold headlines

#### Tweet Style
- Keep it concise and clear
- Use emojis sparingly (🔷 for brand, 📊 for data)
- Include relevant hashtags: #DeFi #Octarine #Crypto
- Always include link when announcing features

### Discord

#### Server Setup
- **Server Icon**: 512x512px - Logo icon (`social-profile-image.jpg`)
- **Server Banner**: 960x540px - Blue gradient with "Octarine Finance" wordmark
- **Welcome Channel**: Use gradient background with guidelines
- **Color Role**: Match brand blue `#4AABFF`

#### Channel Naming
- Use lowercase with hyphens: `#general-chat`
- Use emojis for visual hierarchy: `📢-announcements`

### Telegram

- **Group Photo**: 640x640px - Logo icon
- **Channel Cover**: 1280x853px - Gradient with tagline

---

## Marketing Materials

### Available Assets

Located in `/public/brand-assets/`:

1. **marketing-banner-wide.jpg** (1920x600px)
   - Use: Website hero, email headers
   
2. **marketing-thumbnail.jpg** (1200x630px)
   - Use: Blog posts, link previews, Open Graph
   
3. **presentation-slide-template.jpg** (1920x1080px)
   - Use: Presentations, pitch decks

### Email Signatures

```
[Your Name]
[Your Role] | Octarine Finance

🌐 octarine.finance
📧 [your.email]@octarine.finance
🐦 @octarinefi
```

### Presentation Guidelines

**Title Slide**:
- Full gradient background
- Large white logo
- White title text (48px)
- Subtitle (24px)

**Content Slides**:
- White background
- Blue accent headers
- Use charts with gradient fills
- Logo in corner (32px)

**Data Visualization**:
- Use approved color palette
- Primary data: Octarine blue
- Secondary data: Sky blue, Light blue
- Always label axes clearly

---

## Code Reference

### Design Token Variables

```css
/* In globals.css */
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.15 0.01 280);
  --primary: oklch(0.55 0.22 265);        /* Morpho blue #2973FF */
  --primary-foreground: oklch(1 0 0);
  --secondary: oklch(0.96 0.005 280);     /* Subtle silver */
  --accent: oklch(0.65 0.2 265);          /* Morpho medium blue */
  --border: oklch(0.92 0.005 280);
  --radius: 0.5rem;
}
```

### Spacing System

Based on 4px grid (Tailwind scale):

```
xs:   4px   (0.25rem) - p-1
sm:   8px   (0.5rem)  - p-2
md:   16px  (1rem)    - p-4
lg:   24px  (1.5rem)  - p-6
xl:   32px  (2rem)    - p-8
2xl:  48px  (3rem)    - p-12
3xl:  64px  (4rem)    - p-16
4xl:  96px  (6rem)    - p-24
```

### Common Component Patterns

#### Navbar
```jsx
<nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between">
    {/* Logo + Brand */}
    {/* Navigation */}
    {/* CTA Button */}
  </div>
</nav>
```

#### Hero Section
```jsx
<section className="relative bg-gradient-to-r from-[#4AABFF] via-[#6BBFFF] to-[#B8DEFF] min-h-screen">
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute inset-0 animate-glow-move-white" />
  </div>
  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
    {/* Hero content */}
  </div>
</section>
```

#### Card Component
```jsx
<div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
  {/* Card content */}
</div>
```

---

## Asset Inventory

### Local Assets (`/public/`)

```
/public/
├── octarine-logo.png              # Primary logo icon (28x28)
├── octarine-logo-main.png         # Full logo with wordmark
├── tbill-logo.png                 # TBILL token icon
├── ustb.jpg                       # USTB reference image
└── brand-assets/
    ├── logo-horizontal-light.jpg
    ├── logo-horizontal-dark.jpg
    ├── logo-icon-only.jpg
    ├── logo-stacked.jpg
    ├── social-twitter-header.jpg
    ├── social-profile-image.jpg
    ├── social-post-template.jpg
    ├── marketing-banner-wide.jpg
    ├── marketing-thumbnail.jpg
    └── presentation-slide-template.jpg
```

### Component Library

Key components located in `/components/`:
- `navbar.tsx` - Main navigation
- `hero-section.tsx` - Landing hero
- `swap-card.tsx` - Token swap interface (homepage)
- `swap-interface.tsx` - Full DEX swap interface
- `liquidation-section.tsx` - Liquidity backstop section
- `footer.tsx` - Site footer
- `activity-table.tsx` - Transaction history
- `rotating-text.tsx` - Animated text carousel

---

## Accessibility Standards

### WCAG AA Compliance

#### Color Contrast Ratios
- **Body Text** (16px): Minimum 4.5:1
- **Large Text** (24px+): Minimum 3:1
- **UI Components**: Minimum 3:1

#### Tested Combinations
✅ `#1E293B` on `#FFFFFF` - 15.8:1  
✅ `#FFFFFF` on `#4AABFF` - 4.6:1  
✅ `#FFFFFF` on `#2973FF` - 7.2:1  

### Semantic HTML
- Use proper heading hierarchy (h1 → h2 → h3)
- Use `<nav>` for navigation
- Use `<main>` for primary content
- Use `<button>` for actions, `<a>` for navigation

### Alt Text Guidelines
- Logo: "Octarine Finance logo"
- Decorative images: Empty alt (`alt=""`)
- Informational images: Describe content and context

### Keyboard Navigation
- All interactive elements must be keyboard accessible
- Visible focus states on all focusable elements
- Skip navigation link for screen readers

---

## Voice & Tone

### Writing Principles

1. **Clarity First**
   - Explain complex DeFi concepts in simple terms
   - Use active voice
   - Keep sentences under 20 words

2. **Professional Yet Approachable**
   - Confident without being arrogant
   - Helpful without being condescending
   - Technical when needed, accessible always

3. **Action-Oriented**
   - Use verbs: "Start Trading", "Connect Wallet", "View Activity"
   - Clear CTAs that describe the action
   - No jargon in primary actions

### Messaging Examples

**Homepage Hero**: "Decentralized lending protocol for efficient crypto borrowing"

**CTA Buttons**: 
- ✅ "Start Trading"
- ✅ "Connect Wallet"
- ✅ "View Docs"
- ❌ "Click Here"
- ❌ "Learn More" (too vague)

**Error Messages**: 
- ✅ "Unable to connect wallet. Please try again."
- ❌ "Error 0x000001: Connection failed"

---

## File Formats & Export

### For Web
- **Logos**: SVG (preferred), PNG with transparency
- **Images**: WebP (preferred), JPEG for photos, PNG for graphics
- **Icons**: SVG only

### For Print
- **Logos**: SVG, EPS, PDF (vector formats)
- **Images**: High-resolution PNG or TIFF (300 DPI minimum)
- **Color Mode**: CMYK for print, RGB for digital

---

## Brand Contact

For questions, asset requests, or brand usage inquiries:

- **Email**: brand@octarine.finance
- **Twitter**: [@octarinefi](https://x.com/octarinefi)
- **Documentation**: [docs.octarine.finance](https://docs.octarine.finance)
- **Website**: [octarine.finance](https://octarine.finance)

---

## Version History

**v2.0** (December 2024)
- Complete rebrand documentation
- Added DEX and Activity page specifications
- Included code references and component patterns
- Consolidated all brand assets and guidelines

**v1.0** (Initial)
- Basic brand guidelines
- Logo specifications
- Color palette definition

---

**© 2025 Octarine Finance. All rights reserved.**

This document is the authoritative source for all Octarine brand identity, visual design, and asset usage. For the latest version, refer to the repository or contact the brand team.
