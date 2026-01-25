# Octarine Brand Book

*Version 1.0 | December 2024*

---

## Introduction

Welcome to the Octarine brand book. This guide provides everything you need to represent Octarine consistently across all platforms and materials.

Octarine is a decentralized lending protocol built on trust, transparency, and efficiency. Our visual identity reflects these values through clean design, purposeful color, and clear communication.

---

## The Logo

### Primary Mark

The Octarine logo is an 8-pointed star that represents interconnection and dynamic energy in decentralized finance.

**Available Variations**

#### 1. Icon Only (Black)
Best for: App icons, favicons, profile pictures

```svg
<svg width="28" height="28" viewBox="-100 -100 200 200">
  <g fill="#000000">
    <path transform="rotate(0)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z"/>
    <path transform="rotate(45)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z"/>
    <path transform="rotate(90)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z"/>
    <path transform="rotate(135)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z"/>
    <path transform="rotate(180)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z"/>
    <path transform="rotate(225)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z"/>
    <path transform="rotate(270)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z"/>
    <path transform="rotate(315)" d="M 0 -25 L 15 -55 L 0 -75 L -15 -55 Z"/>
  </g>
</svg>
```

#### 2. Icon Only (White)
Best for: Dark backgrounds, marketing materials

Replace `fill="#000000"` with `fill="#FFFFFF"` in the SVG above.

#### 3. Icon Only (Blue)
Best for: Colored backgrounds, special applications

Replace `fill="#000000"` with `fill="#4AABFF"` in the SVG above.

#### 4. Full Logo (Icon + Wordmark)
Best for: Headers, footers, presentations

Horizontal layout with the 8-pointed star icon followed by "Octarine" in IBM Plex Sans Bold.

**Spacing:** Icon and wordmark are separated by 8px (0.5rem)

---

## Clear Space

Always maintain clear space around the logo equal to half the logo height.

**Minimum Sizes**
- Digital: 24px height
- Print: 0.5 inch height

**Do Not**
- Stretch or distort the logo
- Rotate the logo
- Add effects (shadows, gradients, outlines)
- Change the color outside the approved palette
- Place on cluttered backgrounds

---

## Colors

### Brand Gradient

The Octarine gradient flows from vibrant blue to soft sky blue, representing growth and accessibility in DeFi.

**Primary**  
`#4AABFF`  
**R** 74 **G** 171 **B** 255

**Mid**  
`#6BBFFF`  
**R** 107 **G** 191 **B** 255

**Light**  
`#B8DEFF`  
**R** 184 **G** 222 **B** 255

**CSS**
```css
background: linear-gradient(to right, #4AABFF, #6BBFFF, #B8DEFF);
```

### Supporting Colors

**Interactive Blue**  
`#2973FF` - Buttons, links, active states

**Accent Blue**  
`#5792FF` - Hover states, secondary actions

**Indigo**  
`#6366F1` - Special callouts

**Purple**  
`#A855F7` - Premium features, gradients with blue

### Neutral Palette

**Text**  
`#1E293B` - Headings and body text  
`#64748B` - Secondary text, captions

**Backgrounds**  
`#FFFFFF` - Primary surface  
`#F8FAFC` - Secondary surface  
`#F1F5F9` - Tertiary surface

**Borders**  
`#E2E8F0` - Dividers and outlines

---

## Typography

### Headings
**IBM Plex Sans Bold**  
Used for all headings and titles.

### Body Text
**IBM Plex Sans Regular**  
Used for paragraphs and descriptions.

### UI Elements
**IBM Plex Sans Medium**  
Used for buttons, labels, and navigation.

### Technical Text
**Geist Mono Regular**  
Used for wallet addresses, code, and technical content.

### Type Scale

**Large Heading** 48px / Bold  
**Heading 1** 36px / Bold  
**Heading 2** 24px / Semibold  
**Heading 3** 20px / Semibold  
**Body Large** 18px / Regular  
**Body** 16px / Regular  
**Small** 14px / Regular  
**Caption** 12px / Regular

---

## Buttons

### Primary Action
Blue gradient with white text

```css
background: linear-gradient(to right, #2973FF, #2563EB);
color: #FFFFFF;
padding: 12px 24px;
border-radius: 8px;
font-weight: 500;
```

**Examples:** "Start Trading", "Connect Wallet", "Swap Now"

### Secondary Action
White background with blue text and border

```css
background: #FFFFFF;
color: #2973FF;
border: 1px solid #2973FF;
padding: 12px 24px;
border-radius: 8px;
```

**Examples:** "Learn More", "View Details"

### Ghost Action
Transparent with text only

```css
background: transparent;
color: #64748B;
padding: 8px 16px;
```

**Examples:** Navigation links, subtle actions

---

## Social Media

### Profile Images
Use the icon-only logo (black or white depending on platform)

**Dimensions:** 400×400px minimum

### Cover Images
Use the brand gradient with centered white wordmark

**Twitter:** 1500×500px  
**LinkedIn:** 1584×396px  
**Facebook:** 820×312px

### Post Templates

**Background:** Brand gradient or white  
**Logo:** Top-left corner, white on gradient or black on white  
**Text:** Headings in IBM Plex Sans Bold, body in Regular  
**Call-to-Action:** Primary button style at bottom

**Standard Post:** 1200×675px  
**Story Format:** 1080×1920px

---

## Applications

### Website
Use the full logo (icon + wordmark) in the top-left navigation. Maintain white background for content areas. Apply brand gradient to hero sections.

### Marketing Materials
Feature the brand gradient prominently. Use white logo on gradient backgrounds. Pair with clean product screenshots and minimal text.

### Presentations
Title slides should feature the full gradient background with white logo. Content slides use white backgrounds with blue accents. Include logo in footer at 24px height.

### Print
Use high-resolution PNG or vector SVG/PDF formats. Maintain clear space requirements. Ensure logo is at least 0.5 inches in height.

---

## Voice & Tone

**Clear** - Explain complex concepts simply  
**Confident** - Know our product and communicate decisively  
**Helpful** - Guide users without talking down  
**Professional** - Polished and production-ready

### Examples

**Good:** "Start trading in minutes. Connect your wallet to swap tokens instantly."  
**Avoid:** "Click here to maybe start using our platform if you want."

**Good:** "Transaction confirmed. Your funds are now available."  
**Avoid:** "Success! The blockchain has processed your tx and it's all good now!"

---

## Accessibility

All color combinations meet WCAG AA standards:

**White on Blue Gradient** - 4.6:1 contrast  
**Dark Text on White** - 15.8:1 contrast  
**All interactive elements accessible via keyboard**  
**All images include descriptive alt text**

---

## Downloads

Visit [octarine.finance/brand](https://octarine.finance/brand) to download:

- Logo files (SVG, PNG)
- Color swatches
- Typography files
- Social media templates
- Presentation templates

---

## Questions?

For brand inquiries, asset requests, or usage questions:

**Email:** brand@octarine.finance  
**Twitter:** [@octarinefi](https://x.com/octarinefi)  
**Website:** [octarine.finance](https://octarine.finance)

---

*This brand book is a living document. For the latest version, visit our brand page or contact our team.*

**© 2025 Octarine Finance**
