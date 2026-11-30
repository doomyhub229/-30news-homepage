# Frontend Mentor - News homepage solution

This is a solution to the [News homepage challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl). Frontend Mentor challenges help developers improve their coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
  - [Features](#features)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Project structure](#project-structure)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Getting started](#getting-started)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout depending on their device's screen size.
- See hover and focus states for interactive elements.
- Open and close the mobile navigation menu.
- Experience a responsive layout across mobile, tablet, and desktop devices.

### Screenshot

**Desktop**

![Desktop screenshot](./screenshots/desktop.jpg)

**Mobile**

![Mobile screenshot](./screenshots/mobile.jpg)

### Links

- Solution URL: [Frontend Mentor Solution](https://github.com/doomyhub229/-30news-homepage)
- Live Site URL: [Live Demo](https://doomyhub229.github.io/-30news-homepage/)

### Features

- Responsive mobile-first design.
- Reusable React components.
- Interactive hamburger navigation menu.
- Animated mobile navigation and overlay.
- Close the menu using the Escape key.
- Close the menu by clicking the overlay or navigation links.
- Body scroll locking while the mobile menu is open.
- Focus restoration using React refs when closing the menu with Escape.
- Automatic menu state reset when switching to desktop.
- Responsive images using the HTML picture element.
- CSS Grid and Flexbox layouts.
- Dynamic article rendering using JavaScript array methods.
- Accessible navigation attributes and visible focus styles.

## My process

### Built with

- Semantic HTML5 markup
- CSS3
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Responsive Media Queries
- JavaScript (ES6+)
- JSX
- [React](https://react.dev/) - JavaScript library
- [Vite](https://vite.dev/) - Frontend build tool
- Git and GitHub
- Visual Studio Code

### Project structure

```text
news-homepage/
├── public/
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   └── images/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── News.jsx
│   │   └── Articles.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── screenshots/
│   ├── desktop.jpg
│   └── mobile.jpg
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

### What I learned

This project helped me strengthen my understanding of React fundamentals and responsive web development through a practical, component-based approach.

#### React Components

I learned how to divide a website into smaller, reusable components with separate responsibilities.

```jsx
function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <News />
        <Articles />
      </main>
    </>
  )
}
```

#### State Management with useState

I used the useState hook to manage the mobile navigation menu and update the interface dynamically.

```jsx
const [isOpen, setIsOpen] = useState(false)
```

I also practiced functional state updates.

```jsx
onClick={() => setIsOpen(prev => !prev)}
```

#### Side Effects and Cleanup Functions

I learned how to use useEffect to synchronize React state with browser APIs, manage event listeners, and prevent unwanted scrolling.

```jsx
useEffect(() => {
  if (!isOpen) return

  const previousOverflow = document.body.style.overflow

  document.body.style.overflow = 'hidden'

  return () => {
    document.body.style.overflow = previousOverflow
  }
}, [isOpen])
```

This helped me understand dependency arrays, cleanup functions, and the importance of restoring previous browser state.

#### DOM References with useRef

I used useRef to access the navigation button and restore keyboard focus after closing the mobile menu with Escape.

```jsx
const menuButtonRef = useRef(null)
```

```jsx
menuButtonRef.current?.focus()
```

#### Responsive State Management

I learned how to combine CSS media queries with JavaScript browser APIs.

```jsx
useEffect(() => {
  const mediaQuery = window.matchMedia('(min-width: 1024px)')

  function handleResize(event) {
    if (event.matches) {
      setIsOpen(false)
    }
  }

  handleResize(mediaQuery)

  mediaQuery.addEventListener('change', handleResize)

  return () => {
    mediaQuery.removeEventListener('change', handleResize)
  }
}, [])
```

This prevents the mobile menu from remaining open when switching to the desktop layout.

#### Dynamic Rendering

I practiced rendering multiple articles from arrays using the map() method and unique React keys.

```jsx
{newsArticles.map((article) => (
  <article className="news-article" key={article.id}>
    <h3>{article.title}</h3>
    <p>{article.description}</p>
  </article>
))}
```

#### Responsive Images

I used the HTML picture element to display different images depending on the viewport size without additional JavaScript.

```jsx
<picture>
  <source
    media="(min-width: 768px)"
    srcSet={desktopImage}
  />

  <img
    src={mobileImage}
    alt="Colorful abstract geometric blocks"
    className="hero-image"
  />
</picture>
```

#### CSS Grid and Responsive Layouts

I improved my understanding of CSS Grid, nested grids, fractional units, and responsive layouts.

```css
@media (min-width: 1024px) {
  main {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 30px;
    row-gap: 64px;
  }

  .hero {
    grid-column: 1 / 3;
  }

  .news {
    grid-column: 3 / 4;
  }

  .articles {
    grid-column: 1 / -1;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
```

#### Responsive breakpoints

| Device | Viewport width |
|---|---|
| Mobile | Below 768px |
| Tablet | 768px – 1023px |
| Desktop | 1024px and above |

### Continued development

In future projects, I want to continue improving my knowledge of:

- Advanced React Hooks
- Custom Hooks
- React Router
- REST API integration
- Asynchronous JavaScript
- Form handling and validation
- Context API
- Global state management
- TypeScript
- React Testing
- Web accessibility
- Performance optimization
- Scalable component architecture

My main goal is to become a professional Frontend Developer capable of building modern, responsive, accessible, and maintainable web applications independently.

### Useful resources

- [React Documentation](https://react.dev/) - Official documentation for React components, hooks, and state management.
- [MDN Web Docs](https://developer.mozilla.org/) - Documentation for HTML, CSS, JavaScript, and browser APIs.
- [Vite Documentation](https://vite.dev/guide/) - Development environment and production builds.
- [CSS-Tricks Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/) - A reference for CSS Grid layouts.
- [Frontend Mentor](https://www.frontendmentor.io/) - Practical frontend development challenges.
- [W3C Web Accessibility Initiative](https://www.w3.org/WAI/) - Resources for improving web accessibility.

### AI Collaboration

I used ChatGPT as a learning assistant and code reviewer throughout this project.

The main purpose of AI collaboration was to improve my understanding of React and frontend development rather than simply generate a complete solution.

ChatGPT helped me with:

- Planning the project structure.
- Understanding React Hooks and their responsibilities.
- Reviewing and debugging my code.
- Implementing responsive layouts.
- Understanding event listeners and cleanup functions.
- Identifying stale closure issues.
- Improving navigation accessibility.
- Learning CSS Grid and responsive design techniques.
- Preparing the production build.

I followed a step-by-step learning approach, writing and modifying code, receiving feedback, and testing the implementation locally. AI also provided code examples and complete snippets when needed.

The most useful part of this collaboration was receiving explanations alongside code reviews. AI-generated suggestions still required manual testing and verification in the browser.

## Getting started

### Installation

Install the project dependencies:

```bash
npm install
```

### Development server

Start the local development server:

```bash
npm run dev
```

### Production build

Generate an optimized production build:

```bash
npm run build
```

### Preview production build

Preview the production version locally:

```bash
npm run preview
```

### Build status

The production build completed successfully using Vite.

| Metric | Result |
|---|---:|
| Build time | 578 ms |
| Modules transformed | 30 |
| JavaScript bundle | 225.94 kB |
| JavaScript gzip | 71.43 kB |
| CSS bundle | 4.82 kB |
| CSS gzip | 1.51 kB |

These results represent the local production build and may vary depending on the environment.

## Author

- Frontend Mentor - [@doomyhub229](https://www.frontendmentor.io/profile/doomyhub229)
- GitHub - [@doomyhub229](https://github.com/doomyhub229)

## Acknowledgments

Thanks to Frontend Mentor for providing realistic frontend development challenges and an opportunity to practice modern web development.

Special thanks to ChatGPT for providing technical explanations, code reviews, and guidance throughout the learning process.

---

Built with React, Vite, JavaScript, and CSS.