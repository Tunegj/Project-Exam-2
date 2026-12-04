# AI Usage Log

**Tools used:** Claude Opus 5.5 (Claude app), Figma AI agent

---

## General AI Usage

Claude Opus 5.5 was used as a learning and supporting tool during the project.

I used it to brainstorm project structure, explain Next.js, React and TypeScript concepts, troubleshoot errors, discuss implementation approaches, plan testing, and review documentation.

In some cases, Claude provided example code or code snippets as part of explanations or debugging. All design and UX decisions were my own. I reviewed, tested and adapted all code to the project, and made sure I understood how it works.

The Figma AI agent was used for a loading spinner and for connecting the prototype flows.

---

## AI LOG

### 26.10.2026: Reviewing Kanban tickets

**Problem:** I wanted to make sure my Kanban tickets covered all the necessary details and were clear and easy to understand.

**Fix:** I asked Claude to review my epics and tickets against the project brief. I wrote all the tickets in GitHub myself.

**Outcome:** Claude pointed out missing details and suggested improvements to clarity and structure. I applied the suggestions where they fit.

---

### 26.10.2026: create-next-app failed on folder name

**Problem:** Running `npx create-next-app@latest .` failed with "name can no longer contain capital letters". Using `.` makes create-next-app use the folder name as the npm package name, and my folder was called `Project-Exam-2`. Renaming it straight to lowercase also failed, because Windows treats upper and lower case as the same name.

**Fix:** Claude explained the cause and suggested renaming the folder in two steps via a temporary name.

**Outcome:** I renamed it `Project-Exam-2` → `temp-name` → `project-exam-2`. The GitHub repo kept its name, since the Git connection is stored in the `.git` folder. create-next-app then ran without errors.

---

### 26.10.2026: Reviewing the API fetch wrapper

**Problem:** I wanted feedback on my reusable API fetch wrapper, to make sure it was well structured, handled errors properly and followed good TypeScript practices.

**Fix:** Claude reviewed the implementation and suggested improvements to error handling, header management, environment variable validation, and handling responses without content (HTTP 204).

**Outcome:** I used the feedback to make the API client more reliable while keeping it simple. It's used for every request in the app.

---

### 27.10.2026 - 04.11.2026: Learning Figma properly

**Problem:** I needed help using Figma's features effectively: components, variants, auto layout and prototyping.

**Fix:** Claude explained how the features work and how to use them. All design decisions were my own.

**Outcome:** I created a style guide, reusable components, and desktop and mobile designs more efficiently, and the design files are better organised.

---

### 30.10.2026: Loading spinner in Figma

**Problem:** I needed a loading spinner for the design.

**Fix:** I gave the Figma AI agent instructions on the style I wanted.

**Outcome:** The agent created the spinner, and I adjusted it to match the style guide.

---

### 18.11.2026: Disabling automatic imports in VS Code

**Problem:** VS Code kept adding imports to my files automatically, sometimes ones I didn't want.

**Fix:** Claude guided me through the VS Code settings to turn off the automatic import feature.

**Outcome:** I have more control over my imports, and the files stay cleaner.

---

### 18.11.2026: Loading skeletons

**Problem:** I needed loading states that didn't make the page jump while data was fetched.

**Fix:** Claude explained how to build a reusable skeleton component shaped like the real content, and provided example code.

**Outcome:** I implemented skeletons for the venue cards and sections, which improves the experience while data loads and reduces layout shift.

---

### 19.11.2026: Broken images not using the fallback

**Problem:** Some broken images didn't show the fallback image as expected.

**Fix:** Claude reviewed the code and found that the fallback only handled a missing URL, not a URL that fails to load.

**Outcome:** I added an error handler so broken image URLs also show the fallback image.

---

### 19.11.2026: NextImage error in the gallery

**Problem:** The venue page with the image gallery showed a console error from `NextImage`.

**Fix:** Claude explained that Next.js needs remote image hosts to be configured, which isn't possible with user-provided URLs from any site, and suggested the `unoptimized` prop.

**Outcome:** I added `unoptimized` to the `NextImage` components in `VenueGallery`, and the error disappeared.

---

### 20.11.2026: Styling the calendar

**Problem:** I used react-day-picker for the booking calendar, but didn't know how to change its styling.

**Fix:** Claude explained how to style the calendar with its class name options and Tailwind classes.

**Outcome:** The calendar now matches the rest of the site's design.

---

### 22.11.2026: Booking button label

**Problem:** The booking button didn't show "Select checkout date" after I picked a check-in date.

**Fix:** Claude explained that in react-day-picker v9, clicking the first date sets both `from` and `to` to the same day, so `range.to` is never empty.

**Outcome:** I added a `nights === 0` check, so the label now shows correctly.

---

### 26.11.2026: Forms as modals or pages

**Problem:** I wasn't sure whether the create venue and edit venue forms should be modals or separate pages.

**Fix:** I discussed the options with Claude. Because the forms have many fields, a modal is easy to close by accident, and the user could lose what they've typed.

**Outcome:** I decided to make them separate pages, which also gives each form its own URL.

---

### 01.12.2026: Sticky bar covering the footer

**Problem:** On mobile, the sticky booking bar on the venue page covered the footer.

**Fix:** Claude suggested making the bar `sticky bottom-0` instead of `fixed`, and placing it at the end of the venue page content. A sticky element only stays visible within its parent, so the bar sticks to the bottom of the screen while you scroll the venue page, then stops above the footer.

**Outcome:** The sticky bar no longer covers the footer, and all footer links can be reached.

---

### 01.12.2026: Code review

**Problem:** I wanted a structured, thorough review of my code before finishing.

**Fix:** Claude gave me a checklist for reviewing code, covering consistency, readability, potential bugs, accessibility, and TypeScript best practices.

**Outcome:** I went through my code using this checklist, asked for suggestions where I was unsure, and applied the suggestions I agreed with.

---

### 03.12.2026: cursor: pointer not applied

**Problem:** The log out button didn't show `cursor: pointer`, even after adding the rule to `globals.css`, restarting the server and doing a hard refresh.

**Fix:** Claude explained that rules inside `@layer base` have lower priority than other styles in Tailwind v4, and suggested moving the rule outside the layer.

**Outcome:** The pointer cursor now shows on all buttons.

---

### 03.12.2026: Lighthouse not finding venue metadata

**Problem:** Lighthouse gave the venue page an SEO score of 91, because it didn't find a meta description.

**Fix:** First I added a fallback description for venues without one, but Lighthouse still didn't detect it. Claude explained that Next.js can stream metadata in after the page loads, and suggested adding `htmlLimitedBots: /.*/` to `next.config.ts`, so the metadata is always in the `head`.

**Outcome:** The SEO score went from 91 to 100.

---

### 04.12.2026: Prototype flows in Figma

**Problem:** I struggled for about two hours to get the prototype flows working correctly in Figma.

**Fix:** I asked the Figma AI agent to connect the flows for Guest, Customer and Venue manager, based on the routes I had decided.

**Outcome:** I checked every flow myself in Play mode and adjusted the connections where needed, so the prototype works as intended.

---

### 04.12.2026: Review documentation

**Problem:** I wanted to ensure that the project documentation was complete and accurate.

**Fix:** I went through all the documentation files, checking for missing information, outdated content, and inconsistencies. I also asked Claude for suggestions on improving clarity and completeness.

**Outcome:** The documentation is now ready for submission, with consistent results across README, TESTING.md and this log.

---
