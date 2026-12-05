# Holidaze

![screenshot of Holidaze homepage](docs/images/desktop-home.png)

Holidaze is a responsive venue booking site created for the Noroff Project Exam 2.

The application allows all visitors to browse venues and view a calendar with available and booked dates.
Customers can create bookings, view upcoming bookings and update their profile.
Venue managers can create, edit and delete a venue, view upcoming bookings for their venue and update their profile.

The project was built using TypeScript, Next.js, Tailwind CSS and the Noroff Holidaze API.

Live site: [Vercel](https://holidaze-tone.vercel.app/)

## Features

**All visitors**

- Browse venues, with "New venues" and "Top rated venues" on the home page
- Live search with the query saved in the URL (`?q=`)
- Venue page with image gallery (swipe on mobile), amenities, location and host
- Calendar showing available and booked dates

**Customers**

- Register with a `stud.noroff.no` email address, log in and log out
- Book a venue by picking dates and number of guests
- See upcoming and past bookings, and cancel upcoming ones
- Update avatar and bio

**Venue Managers**

- Create, edit and delete a venue
- See upcoming and past bookings for each venue
- Update avatar and bio

**General**

- Responsive from 375px, keyboard accessible, with loading skeletons and clear error messages

## Screenshots

### Venue page

![Venue page with gallery and booking calendar](docs/images/desktop-venue.png)

### Venue manager profile

![Venue manager profile](docs/images/desktop-profile.png)

### Mobile

<p>
  <img src="docs/images/mobile-home.png" alt="Home page on mobile" width="250" />
  <img src="docs/images/mobile-venue.png" alt="Venue page on mobile" width="250" />
  <img src="docs/images/mobile-menu.png" alt="Mobile menu open" width="250" />
</p>

## Tech Stack

- HTML5 - Semantic page structure
- TypeScript - Type-safe JavaScript
- Tailwind CSS - Responsive styling and layout
- Next.js - React framework for routing, server rendering and production builds
- Noroff Holidaze API - Venues, bookings and profiles
- Noroff Auth API - Authentication
- Vercel - Production deployment

## Installation

### Prerequisites

Make sure you have Node.js and npm installed on your machine before proceeding with the installation steps.

1. Clone the repository:

```bash
git clone https://github.com/Tunegj/Project-Exam-2.git
```

2. Open the project folder

```bash
cd Project-Exam-2
```

3. Install dependencies

```bash
npm install
```

## Running the Application

Start the local development server:

```bash
npm run dev
```

To create a production build, run:

```bash
npm run build
```

To preview the production build locally, run:

```bash
npm run start
```

## Environment Variables

Copy the example:

```bash
cp .env.example .env.local
```

Get an API key from the Noroff API

```bash
NEXT_PUBLIC_API_BASE_URL=https://v2.api.noroff.dev
NEXT_PUBLIC_API_KEY=your-noroff-api-key
```

The .env.local file should not be committed if it contains private or environment-specific information.

## Figma Design

[Figma file](https://www.figma.com/design/KHlH2u7707dgxjiQWLIRUE/Holidaze?node-id=25-3795&t=eqel3nT5eyzn7ZPf-1): Style guide, desktop and mobile designs, and a clickable prototype on mobile pages with three flows: Guest, Customer and Venue manager

## Kanban Board & Roadmap

- [Kanban Board](https://github.com/users/Tunegj/projects/16): epics per phase, with sub-tasks, size and priority labels, and dates.
- [Roadmap](https://github.com/users/Tunegj/projects/16/views/4): timeline grouped by epic from October to December

![Roadmap grouped by epic:](docs/images/roadmap.png)

## AI Usage

Claude was used as a learning and development aid throughout the project.

It supported me in tasks such as:

- Explaining concepts and syntax
- Reviewing existing code for accessibility, maintainability and general errors in syntax
- Suggesting small improvements to validation and error handling
- Reviewing README and project documentation

AI generated suggestions were reviewed, adapted, and tested before being added to the project. I did not use AI to generate any code that was added to the project without first reviewing and testing it. The final implementation decisions and code remain my own responsibility.

See [docs/AI_LOG.md](docs/AI_LOG.md) for a detailed log.

## Future Improvements

- Guests can rate past stays (needs a review endpoint)
- Owners can disable their venues
- Sort and filter venues by price, guests, location and rating
- Next.js image optimization for remote venue images, to improve mobile performance

## Testing & Validation

Every user story in the brief was tested manually on desktop and mobile, plus error cases. Bugs found were logged and fixed. Full results: [docs/TESTING.md](docs/TESTING.md)

### HTML Validation

W3C validator: no errors or warnings on `/`, `/venues` and `/venues/:id`. Only information messages about trailing slashes, which Next.js generates.

### Accessibility Testing

- WAVE: 0 errors and 0 alerts on all main pages, AIM score 10/10
- Keyboard only: everything reachable, visible focus, Esc closes popups
- Checked at 375, 768, and 1024px

### Lighthouse

Accessibility, Best practices and SEO: 100 on all tested pages after fixes. Performance: 98 to 100 on desktop, 87 to 89 on mobile.

[Lighthouse reports](docs/lighthouse/)

### SEO and Sharing

- Unique title and description on every page, with a title template
- OpenGraph and Twitter tags: venue links show the venue's name, description and first image when shared (tested with opengraph.xyz)
- JSON-LD (`LodgingBusiness`) on venue pages: Google Rich Results Test found valid structured data
- `robots.txt` that keeps private pages out of search results

## Known Issues

- Mobile performance is limited by large user-provided venue images.
- Venue share images use the venue's first photo. These are user-provided, so the size varies and platforms crop them.

## Deployment

### Live site

[Vercel](https://holidaze-tone.vercel.app/)

### Repository

[GitHub](https://github.com/Tunegj/Project-Exam-2)

## Author

Tone Gjerde

Noroff Frontend Development student.

[GitHub](https://github.com/tunegj)
