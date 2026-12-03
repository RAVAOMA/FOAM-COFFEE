# Foam Coffee: Website Redesign

A front-end redesign of the Foam Coffee website, built as a single-page application with React for a course quiz.

| | |
|---|---|
| **Client's current website** | https://www.foamcoffeeph.com |
| **Repository** | https://github.com/RAVAOMA/FOAM-COFFEE |
| **Local address when running** | http://localhost:5173 |

## Table of Contents

1. [About the Client](#about-the-client)
2. [Why the Current Website Needs Improvement](#why-the-current-website-needs-improvement)
3. [What This Redesign Delivers](#what-this-redesign-delivers)
4. [Routes and Pages](#routes-and-pages)
5. [Tech Stack](#tech-stack)
6. [Getting Started (Windows and Mac)](#getting-started-windows-and-mac)
7. [Project Structure](#project-structure)
8. [Reusable Components](#reusable-components)
9. [Dummy Data](#dummy-data)
10. [Git Workflow](#git-workflow)
11. [Notes and Limitations](#notes-and-limitations)

## About the Client

**Foam Coffee** is a Philippine coffee shop brand established in **2021**. It started in Baguio City and has since grown into a small chain with its own roastery. Its tagline is "Indulge in Flavor", and it also offers franchise opportunities to aspiring coffee entrepreneurs.

**What they offer**

- **Coffee blends:** signature blends made from premium beans.
- **Pastries and snacks:** baked goods and light bites.
- **All-day meals:** Asian-fusion breakfast, lunch and dinner plates.

**Branches (as listed on the current website)**

| Branch | Location | Hours |
|---|---|---|
| Legarda | Baguio, Benguet | 7:00 AM to 1:00 AM |
| Travelite | Baguio, Benguet | Open 24/7 |
| Clark | SM City Clark, Pampanga | 10:00 AM to 9:00 PM |
| Antipolo | Sumulong Hwy, Antipolo, Rizal | 10:00 AM to 12:00 AM |

The business already has a live website (built on Wix), which is the reference for this redesign: https://www.foamcoffeeph.com

## Why the Current Website Needs Improvement

After reviewing the live site, these are the main problems that a redesign can fix:

1. **Everything is on one page.** Branches, the story, offerings and the footer all sit on a single scrolling home page. There are no separate pages for the menu, branches, about or franchise, so visitors cannot link to or find specific information easily.
2. **There is no menu and there are no prices.** The site mentions "Coffee Blends" and "Pastries & Snacks" but never names an actual drink or dish, which is the first thing a coffee customer looks for.
3. **Template placeholder content was left in.** The footer phone number is the Wix default (`123-456-7890`), and the Instagram section still carries Wix's demo content, including a "#wix" heading and the stock caption "style meets sunsets… #LifeGallery #EclecticLiving". This makes the brand look unfinished.
4. **The copy contradicts itself.** The story says the company operates "over 4 branches in Baguio City", yet only four branches are listed in total and two of them are in Pampanga and Rizal.
5. **Franchising is mentioned but not supported.** The site advertises franchise opportunities, but there is no franchise page, no package information, and no inquiry form.
6. **Contact options are thin.** The only ways to reach the company are a Gmail address and an email newsletter box. There is no contact form and no consolidated branch hours.
7. **There is no team section.** Visitors cannot see who is behind the brand, which weakens trust and the franchise pitch.

## What This Redesign Delivers

- A **mobile-responsive** layout built with the Bootstrap grid, including a collapsing navigation menu.
- An **informative landing page** covering who Foam Coffee is, what it serves, guest favorites, branches, the team, testimonials and a franchise call-to-action.
- **Dedicated pages** for the menu, branches, about, franchise and contact.
- A true **single-page application (SPA)**: navigation uses React Router, so no page reloads happen between routes.
- **Reusable components** and **dummy data files** that keep content separate from layout.

## Routes and Pages

| Route | Page | What it is about |
|---|---|---|
| `/` | Home | The landing page: hero, brand story with key numbers, what Foam Coffee serves, guest favorites, branch previews, the team, testimonials and a franchise call-to-action. |
| `/menu` | Menu | The full menu of 12 items with category filter buttons (All, Coffee, Non-Coffee, Pastries & Snacks, All-Day Meals). Each item shows an image, description, price and a best-seller badge. |
| `/branches` | Branches | All four branches with photo, address and opening hours. A province filter (All, Benguet, Pampanga, Rizal) and a "Get directions" link to Google Maps for each branch. |
| `/about` | About | The company story, core values, a timeline of milestones from 2021, and the full team. |
| `/franchise` | Franchise | Three franchise packages (Kiosk, Café, Flagship) with investment ranges, the four steps to opening a branch, and an inquiry form with validation. |
| `/contact` | Contact | Contact details, branch hours and a contact form with validation. |
| `*` | Not Found | A friendly page shown for any unknown address, with a link back to the home page. |

## Tech Stack

- **React** (latest version at the time of development), written in plain **JavaScript**. TypeScript is not used.
- **Vite** for the development server and build.
- **React Router** (`react-router-dom`) for client-side routing.
- **Bootstrap** with the **Bootswatch** "Lux" theme, using **Bootstrap classes only**. No Bootstrap components and no component libraries are used. All components are written from scratch.

## Getting Started (Windows and Mac)

### 1. Prerequisites

Install these first if you do not have them:

- **Git**: https://git-scm.com/downloads
- **Node.js 20.19 or newer** (npm is included): https://nodejs.org. The project was developed on a recent Node.js release.

Check that they are installed by opening a terminal and running:

```bash
node -v
npm -v
git --version
```

Each command should print a version number.

- **Windows:** use PowerShell, Command Prompt or Git Bash.
- **Mac:** use the Terminal app.

### 2. Clone, install and run

The commands are the same on both systems:

```bash
git clone https://github.com/RAVAOMA/FOAM-COFFEE.git
cd FOAM-COFFEE
npm install
npm run dev
```

Then open the address printed in the terminal, normally **http://localhost:5173**. Press `Ctrl + C` in the terminal to stop the server.

### 3. Other useful commands

| Command | What it does |
|---|---|
| `npm run build` | Creates a production build in the `dist` folder. |
| `npm run preview` | Serves the production build locally. |
| `npm run lint` | Checks the code with ESLint. |

### Troubleshooting

- **`command not found: npm` or `'npm' is not recognized`:** Node.js is not installed, or the terminal was opened before installing it. Install Node.js, then open a new terminal window.
- **Windows PowerShell says "running scripts is disabled":** run the same commands in Command Prompt or Git Bash instead.
- **The port is already in use:** Vite automatically picks the next free port. Use the address shown in the terminal.
- **Install errors:** make sure your Node.js version is 20.19 or newer (`node -v`).

## Project Structure

```
FOAM-COFFEE/
├── public/
│   └── images/              Photos used across the site (hero, menu, branches, team, offerings)
├── src/
│   ├── components/          Reusable UI components
│   ├── data/                Dummy data files (one per kind of content)
│   ├── pages/               One component per route
│   ├── utils/               Helper functions: formatPrice and form validators
│   ├── App.jsx              Layout and route definitions
│   └── main.jsx             App entry point, router and Bootswatch theme
├── index.html
├── package.json
└── README.md
```

## Reusable Components

| Component | Purpose | Used in |
|---|---|---|
| `Navbar` | Responsive navigation built from `navLinks.js`, highlights the active page | Every page |
| `Footer` | Quick links and contact details | Every page |
| `SectionHeading` | Consistent title and subtitle for sections | Every page |
| `ScrollToTop` | Scrolls to the top when the route changes | App |
| `Hero` | Full-width banner with title and call-to-action buttons | Home |
| `OfferingCard` | Card for a product category | Home |
| `MenuItemCard` | Menu item with image, description, price and badge | Home, Menu |
| `CategoryFilter` | Row of filter buttons | Menu, Branches |
| `BranchCard` | Branch photo, address, hours and optional directions link | Home, Branches |
| `TeamMemberCard` | Team member photo, role and bio | Home, About |
| `TestimonialCard` | Star rating, comment and customer name | Home |
| `ValueCard` | Card for a company value | About |
| `TimelineItem` | One milestone in the company timeline | About |
| `FranchisePackageCard` | Franchise package with investment range and inclusions | Franchise |
| `StepCard` | Numbered step in the franchise process | Franchise |
| `FormField` | Label, input, dropdown or textarea with error message | Franchise, Contact |
| `FranchiseInquiryForm` | Franchise inquiry form with validation | Franchise |
| `ContactForm` | Contact form with validation | Contact |

## Dummy Data

All content lives in `src/data/`, separate from the components that display it. Files and keys use camelCase, IDs are lowercase kebab-case slugs, and prices are numbers in Philippine pesos.

| File | Content |
|---|---|
| `siteInfo.js` | Brand name, tagline, story, contact details and key numbers |
| `navLinks.js` | Navigation links and paths |
| `branches.js` | The four branches with addresses and hours |
| `offerings.js` | The three product categories |
| `menuCategories.js` | Menu filter categories |
| `menuItems.js` | Twelve menu items with prices |
| `teamMembers.js` | Four team members |
| `testimonials.js` | Three customer reviews |
| `franchisePackages.js` | Three franchise packages and the four opening steps |
| `coreValues.js` | Four company values |
| `milestones.js` | The company timeline |
| `contactSubjects.js` | Subject options for the contact form |

**What is real and what is dummy:** the brand name, tagline, 2021 founding year, branch names, addresses and hours, the three product categories and the contact email come from the live Foam Coffee website. Everything else (menu items and prices, team members, testimonials, franchise packages and costs, values, timeline details after 2021, and the phone number) is **dummy data** written for this project.

## Git Workflow

Work was done on separate branches, one per screen or feature, with small commits per component. Each branch was merged into `main` through a Pull Request.

| Branch | Purpose |
|---|---|
| `chore/project-setup` | Vite React project with Bootswatch and React Router |
| `feature/dummy-data` | Dummy data files |
| `chore/untrack-node-modules` | Stop tracking `node_modules` and `.DS_Store` |
| `feature/layout-and-routing` | Navbar, footer, routes and placeholder pages |
| `feature/home-page` | Landing page and its components |
| `feature/menu-page` | Menu page with category filter |
| `feature/branches-page` | Branches page with province filter |
| `feature/about-page` | About page, values and timeline |
| `feature/franchise-page` | Franchise page, packages and inquiry form |
| `feature/contact-page` | Contact page and form |

## Notes and Limitations

- **The forms do not send data anywhere.** This is a front-end project with no backend. After a valid submission the forms show a thank-you message and clear their fields.
- **Navigation never reloads the page.** Internal links use React Router. The only links that leave the app are "Get directions" (Google Maps) and the email links.
- **Dummy data is for demonstration only.** Menu items, prices, people, reviews and franchise costs are not real Foam Coffee information.
- **This is a student project** and is not affiliated with Foam Coffee.
