# Ahron Glenn Rabino — Personal Portfolio

My ADV101 final project: a multi-page personal portfolio website built with **Next.js (App Router)** and **Tailwind CSS**. It introduces who I am, what I've studied, the skills I have and the projects I've built, and lets visitors contact me.

Live site: https://portfolio-ahrxnnn.vercel.app/

## Features

- **4 pages**, each with its own route: Home (`/`), About (`/about`), Projects (`/projects`), Contact (`/contact`)
- **Home hero** with name, role, tagline, avatar and call-to-action buttons
- **About page** with biography, education, skills grouped by category, career goals and a viewable/downloadable resume
- **Projects page** with reusable project cards, a **category filter** and a **search box**
- **Contact form** with controlled inputs, validation for empty fields and email format, and success/error messages
- **Dark / light theme toggle** (dark by default, choice saved in `localStorage`)
- **Mobile hamburger menu** (closes with a link click or the Escape key)
- **Shared navbar and footer** with an active-link highlight
- **Responsive** on mobile, tablet and desktop using `sm`, `md` and `lg` breakpoints
- **Bonus:** page titles and meta descriptions (SEO), fade-in page animations, alt text, `aria` labels and keyboard-friendly controls

## Folder Structure

```
portfolio/
├── app/
│   ├── layout.js          Root layout: Navbar, Footer, ThemeProvider, SEO metadata
│   ├── page.js            Home
│   ├── about/page.js      About
│   ├── projects/page.js   Projects
│   └── contact/page.js    Contact
├── components/            Reusable UI components (Navbar, Footer, ProjectCard, ...)
├── context/               ThemeContext (dark/light theme shared with useContext)
├── data/                  profile.js, projects.js, skills.js, education.js, navLinks.js
├── public/                images and resume.pdf
├── README.md
└── package.json
```

## Author

GitHub: [@ahrxnnn](https://github.com/ahrxnnn)
