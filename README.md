# Vipin Pandey — Portfolio

Modern, responsive personal portfolio built with:

- React + Vite
- Tailwind CSS
- GSAP (smooth scroll/section animations + hover effects)
- Theme support (Morning / Evening / Night)
- Cursor trail effect
- Scrollspy + animated mobile hamburger menu

## Run locally

```bash
npm install
npm run dev
```

## Resume button (important)

The header “Resume” button points to `public/Vipin_Resume.pdf`.

- Put your PDF at `public/Vipin_Resume.pdf`
- Then the Resume button will **view/download** correctly

## Project structure

```
src/
  components/
    Button.jsx
    Container.jsx
    CursorTrail.jsx
    Header.jsx
    ProjectCard.jsx
    SectionHeading.jsx
    ThemeSwitcher.jsx
  hooks/
    useScrollSpy.js
    useTheme.js
  lib/
    profile.js
    sections.js
  sections/
    About.jsx
    Contact.jsx
    Experience.jsx
    Footer.jsx
    Home.jsx
    Projects.jsx
    Skills.jsx
  App.jsx
  index.css
  main.jsx
```
