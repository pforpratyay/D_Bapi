---
name: Royal Bengal Luxe
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#ffb4a8'
  on-secondary: '#690000'
  secondary-container: '#8f0f07'
  on-secondary-container: '#ff9a8a'
  tertiary: '#d0cecb'
  on-tertiary: '#30312e'
  tertiary-container: '#b4b3af'
  on-tertiary-container: '#454543'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#ffdad4'
  secondary-fixed-dim: '#ffb4a8'
  on-secondary-fixed: '#410000'
  on-secondary-fixed-variant: '#8f0f07'
  tertiary-fixed: '#e4e2de'
  tertiary-fixed-dim: '#c8c6c3'
  on-tertiary-fixed: '#1b1c1a'
  on-tertiary-fixed-variant: '#474744'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.1em
  button-text:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '700'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  section-padding-desktop: 120px
  section-padding-mobile: 64px
  margin-page: 5vw
---

## Brand & Style

The design system is a sophisticated fusion of traditional Bengali heritage and contemporary fine-dining luxury. It aims to evoke a sense of "Royal Hospitality"—where the warmth of a home-cooked meal meets the grandeur of a palace. The target audience is discerning diners seeking an authentic but elevated culinary experience.

The visual style is **Contemporary Luxury with Glassmorphism**. This approach balances the weight of heritage (deep blacks and golds) with modern digital lightness (translucent layers and blurred backgrounds). By utilizing glassmorphism, we create depth and a sense of "preciousness" around the food imagery, treating each dish like a curated piece of art.

**Key Aesthetic Pillars:**
- **Heritage Luxe:** Utilizing gold filigree patterns (subtle) and high-contrast typography to signal premium quality.
- **Warm Invitation:** Using "Warm White" surfaces instead of clinical pure white to keep the interface appetizing.
- **Depth & Texture:** Soft shadows and glass layers mimic the layered complexity of a signature biriyani.

## Colors

The palette is rooted in the "Royal Bengali" aesthetic. 

- **Deep Black (#111111):** Used for primary backgrounds and high-contrast text sections. It provides a dramatic, evening-dining atmosphere that makes photography pop.
- **Royal Gold (#D4AF37):** Reserved for primary actions, decorative borders, and brand accents. It signals prestige and excellence.
- **Warm White (#F8F6F2):** Used for secondary surfaces, card backgrounds, and readability. It softens the starkness of the black and gold.
- **Rich Maroon (#800000):** Used for secondary accents, "Book a Table" calls to action, and interactive states to evoke spice, heat, and passion.

**Usage Note:** Maintain a high contrast ratio. Text on Black should be Warm White or Gold; text on Warm White should be Deep Black or Maroon.

## Typography

Typography balances the "Old World" charm with "New World" clarity. 

**Playfair Display** is used for all headlines and display elements. It should be typeset with tight letter-spacing for large sizes and ample line height for paragraphs. 

**Montserrat** provides a clean, geometric contrast. It is used for body copy, menu item descriptions, and labels to ensure maximum legibility, especially in the dark mode environment. 

**Formatting Rules:**
- Large display headings should use "Sentence case" or "Title Case."
- Labels and Small UI actions should use "UPPERCASE" with increased letter spacing (0.1em) to maintain a premium, architectural feel.

## Layout & Spacing

This design system utilizes a **12-column Fluid Grid** for desktop and a **4-column grid** for mobile. 

The spacing philosophy is "Generous & Airy." Luxury is defined by the space between elements. Avoid crowding the UI; favor large margins and substantial padding between sections to allow the food photography to "breathe."

**Breakpoints:**
- **Desktop:** 1200px+ (12 columns, 24px gutter)
- **Tablet:** 768px - 1199px (8 columns, 20px gutter)
- **Mobile:** 0px - 767px (4 columns, 16px gutter)

Vertical rhythm is based on an 8px base unit. Section heights should vary to create a dynamic scrolling experience, alternating between full-bleed imagery and centered content blocks.

## Elevation & Depth

To achieve the modern luxury aesthetic, we use a combination of **Glassmorphism** and **Ambient Shadows**.

1.  **The Base:** Deep Black (#111111).
2.  **Level 1 (Cards/Containers):** Warm White (#F8F6F2) with a 24px blur shadow (Color: #000000, Opacity: 15%).
3.  **Level 2 (Overlays/Modals):** Glassmorphic surfaces. Use a background blur of 16px-20px with a semi-transparent Deep Black (60% opacity) and a thin 1px border in Gold (20% opacity) to define the edge.
4.  **Floating Elements:** Buttons and floating action elements use a sharper shadow to indicate interactivity, suggesting they sit physically higher than the content.

Shadows should never be pure gray; they should always have a slight tint of the background to feel integrated.

## Shapes

The shape language is "Softened Luxury." We avoid harsh, aggressive corners in favor of elegant, deliberate curves.

- **Primary Cards:** 1rem (16px) corner radius.
- **Buttons:** 0.5rem (8px) for a structured look, or full-pill for "Special" actions.
- **Inputs:** 0.5rem (8px).
- **Featured Imagery:** Often uses a "Container Shape" like a large arch or an asymmetric rounded corner (e.g., top-left and bottom-right rounded at 4rem) to mimic traditional Bengali architecture or plate curves.

## Components

### Buttons
- **Primary:** Royal Gold background with Deep Black text. Bold weight. Slight elevation on hover.
- **Secondary:** Transparent background with a 2px Maroon border and Maroon text.
- **Tertiary:** Text-only in Gold with a subtle underline.

### Cards
Luxury cards for Menu Items or Blog posts use the Warm White surface. They feature a high-quality image at the top, a "Playfair Display" title, and a "Montserrat" price or description. The transition on hover should involve a slight scale-up (1.02x) and an increase in shadow depth.

### Input Fields
Inputs are Deep Black with a 1px Warm White border. On focus, the border transitions to Royal Gold. Labels sit above the field in Montserrat (Label-md style).

### Chips/Tags
Used for dietary tags (e.g., "Chef's Special," "Spicy"). These are small, pill-shaped elements with a Maroon background and Warm White text to draw attention without disrupting the hierarchy.

### Navigation
The navigation bar is a fixed glassmorphic element at the top. It uses the Deep Black background with 70% opacity and a 20px backdrop-blur. Links are Gold on hover.

### Featured Menus
Use a "Two-Column Split" layout: High-quality food photography on one side, and an elegant, serif-heavy menu description on the other. Use gold dividers between items.