# Sebastian Guzman | Personal Portfolio Website

Final Project for **COP 3835 - Designing Web Pages** at Florida International University (Fall 2026).

A responsive, accessible, mobile-first personal portfolio that introduces me, shows my skills, and showcases three projects.

## Live Links

- **GitHub Repository URL:** https://github.com/guzseb2020-cmyk/guzseb2020-cmyk.github.io
- **Published Website URL:** https://guzseb2020-cmyk.github.io/

## Technologies

- HTML5 (semantic landmarks, accessible forms and tables)
- CSS3 (external stylesheet, custom properties, Flexbox, CSS Grid, mobile-first media queries)
- JavaScript ES6 (DOM manipulation, event listeners, JSON, form validation)
- Git and GitHub Pages (version control and deployment)

## Features

- **Five sections:** Home, About Me, Skills, Projects, and Contact
- **Mobile-first layout** tested at about 375px, 768px, and 1280px
- **Responsive navigation:** a Menu button on phones that opens and closes the links (works by touch, mouse, and keyboard, with `aria-expanded` and `aria-controls`) and a horizontal bar on larger screens
- **Dark/light theme toggle**
- **Skills table** with category, technology, proficiency, and application
- **JavaScript-generated project gallery** built from an array of objects, with category filter buttons and `JSON.stringify()` / `JSON.parse()`
- **Contact form** with HTML5 validation (`required`, `minlength`, `maxlength`, `pattern`), JavaScript validation, and visible error and success messages (no data is sent to a server)
- **Accessibility:** skip link, visible focus states, labeled form fields, text error messages, descriptive alt text, and reduced-motion support
- **Performance:** optimized JPG images, lazy-loaded project images, and no external libraries

## Project Structure

```
guzseb2020-cmyk.github.io/
├── index.html
├── style.css
├── script.js
├── README.md
├── github_links.txt
├── images/
├── wireframes/
└── documentation/
```

## Run Locally

1. Download or clone the repository.
2. Open `index.html` in a web browser.
