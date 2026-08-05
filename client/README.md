# D Bapi Biriyani Frontend

## Objective

Build a production-ready React application from the provided Stitch design.

The design files are located outside this project in the ../design folder.

---

## Design References

Use these folders as the source of truth.

../design/home
../design/menu
../design/contact
../design/outlets
../design/mobilepage
../design/preview

Each page contains:

- screen.png → visual design
- code.html → exported Stitch HTML

Use the HTML only to understand structure.

Use the screenshots as the primary reference for layout, spacing, colors, typography and responsiveness.

---

## Technical Requirements

- React (Vite)
- Tailwind CSS
- React Router DOM

---

## Architecture

Create reusable components.

Examples:

- Navbar
- Footer
- Hero
- SectionTitle
- Button
- MenuCard
- GalleryGrid
- OutletCard
- ContactForm

Avoid duplicated code.

---

## Routing

Create separate routes for:

- /
- /menu
- /outlets
- /contact

If appropriate, merge mobile-specific layouts into responsive versions instead of creating a separate page.

---

## Responsive Design

Support:

- Mobile
- Tablet
- Laptop
- Desktop

The exported HTML is only a reference.

Improve responsiveness where necessary.

---

## Coding Standards

- Semantic HTML
- Functional Components
- Modern React
- Clean folder structure
- Reusable UI
- No inline CSS
- Tailwind utility classes
- Accessible markup
- Meaningful component names

---

## Important

Do NOT directly convert HTML into JSX.

Instead:

1. Analyze the HTML.
2. Analyze every screenshot.
3. Understand the design.
4. Rebuild the interface using reusable React components.
5. Keep the final UI visually as close as possible to the provided design.




## Preview

The file:

../design/preview/code.html

contains the complete exported preview of the entire website.

Use it only to understand:

- Overall website layout
- Shared sections
- Navigation flow
- Page relationships
- Component hierarchy

Do NOT copy or convert its HTML directly into React components.

Treat the design screenshots as the primary source of truth for the final UI.


## Additional Documentation

Also read:

../design/DESIGN.md

Use it to understand any design notes, specifications or implementation details provided by Stitch.