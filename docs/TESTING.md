# Testing

Manual test of every user story in the Holidaze brief, plus error cases, on desktop and mobile.

## Set up

|                            |                                                    |
| -------------------------- | -------------------------------------------------- |
| Test date                  | 2026-12-03                                         |
| Deployed URL               | https://holidaze-tone.vercel.app/                  |
| Customer test account      | `test_customer` (stud.noroff.no email)             |
| Venue manager test account | `test_manager1` (stud.noroff.no email)             |
| Desktop                    | Chrome (158.0.8127.108, 64-bit)                    |
| Mobile                     | Devtools at 375px, Chrome (158.0.8127.108, 64-bit) |

Also smoke-tested the main flows in Firefox: browse, open a venue, book, open the profile, and open the mobile menu. No issues found.

**Result key**

| Symbol | Meaning        |
| ------ | -------------- |
| ✅     | Passed         |
| ❌     | Failed         |
| ➖     | Not applicable |

---

## Visitor (not logged in)

| User story                                                  | Page              | Expected result                                                                                              | Desktop | Mobile | Bug                         | Notes                           |
| ----------------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------ | ------- | ------ | --------------------------- | ------------------------------- |
| A visitor can view available venues                         | `/venues` and `/` | I can see a list of venues with basic information                                                            | ✅      | ✅     |                             |                                 |
| A user can search for a specific venue                      | `/venues`         | Results update while typing; the URL gets `?q=`; a clear message if nothing matches                          | ❌      | ❌     | See B1 and B2 in bug report | B1 and B2 fixed and retested ✅ |
| A user can view a specific venue page                       | `/venues/:id`     | I can see detailed information about the venue, including images, description, amenities, location and owner | ❌      | ❌     | See B3 in bug report        | B3 fixed and retested ✅        |
| A user can view a calendar with available dates for a venue | `/venues/:id`     | Past and booked dates are disabled; free dates can be selected                                               | ✅      | ✅     |                             |                                 |
| A user can not book a venue                                 | `/venues/:id`     | Asked to log in or register; no booking is sent                                                              | ✅      | ✅     |                             |                                 |

## Customer (logged in)

| User story                                                    | Page          | Expected result                                                                              | Desktop | Mobile | Bug                         | Notes                           |
| ------------------------------------------------------------- | ------------- | -------------------------------------------------------------------------------------------- | ------- | ------ | --------------------------- | ------------------------------- |
| A user with a stud.noroff.no email may register as a customer | `/register`   | Success message; can log in; profile says "Customer"                                         | ✅      | ✅     |                             |                                 |
| A customer can log in                                         | `/login`      | Redirected; the header shows Profile and Log out                                             | ✅      | ✅     |                             |                                 |
| A customer can book a venue                                   | `/venues/:id` | Can select available dates; success message; dates are now disabled in the calendar          | ✅      | ✅     |                             |                                 |
| A customer can view their upcoming bookings                   | `/profile`    | The upcoming bookings are under Upcoming, past stays are under Past                          | ✅      | ✅     |                             |                                 |
| A customer can cancel a booking                               | `/profile`    | Can cancel an upcoming booking; the booking is removed from Upcoming                         | ✅      | ✅     |                             |                                 |
| A customer can upgrade their Avatar                           | `/profile`    | Can paste a new avatar URL; success message; the profile and header shows the updated avatar | ❌      | ❌     | See B4 and B6 in bug report | B4 and B6 fixed and retested ✅ |
| A customer can log out                                        | header        | Can log out; redirected; the header now shows Login and Register                             | ✅      | ✅     |                             |                                 |

## Venue Manager (logged in)

| User story                                                         | Page                   | Expected result                                                                                              | Desktop | Mobile | Bug                  | Notes                    |
| ------------------------------------------------------------------ | ---------------------- | ------------------------------------------------------------------------------------------------------------ | ------- | ------ | -------------------- | ------------------------ |
| A user with a stud.noroff.no email may register as a venue manager | `/register`            | Success message; can log in; profile says "Venue Manager"                                                    | ✅      | ✅     |                      |                          |
| A venue manager can log in                                         | `/login`               | Redirected; the header shows Profile and Log out                                                             | ✅      | ✅     |                      |                          |
| A venue manager can upgrade their Avatar                           | `/profile`             | Can paste a new avatar URL; success message; the profile and header shows the updated avatar                 | ✅      | ✅     |                      |                          |
| A venue manager may create a new venue                             | `/venues/create`       | Redirected to the new venue page with the right data                                                         | ✅      | ✅     |                      |                          |
| A venue manager can edit an existing venue                         | `/venues/:id/edit`     | Changes are saved; redirected to the venue page with updated data                                            | ❌      | ❌     | See B5 in bug report | B5 fixed and retested ✅ |
| A venue manager can delete an existing venue                       | `/venues/:id/edit`     | Venue is removed; redirected to the profile page                                                             | ✅      | ✅     |                      |                          |
| A venue manager can view bookings for a venue they manager         | `/venues/:id/bookings` | Customer, dates, guests and total are shown under Upcoming and Past                                          | ✅      | ✅     |                      |                          |
| A venue manager can not book their own venue                       | `/venues/:id`          | "Your venue" panel instead of the calendar, the mobile bar says "View bookings"                              | ✅      | ✅     |                      |                          |
| A venue manager can book other venues                              | `/venues/:id`          | Can select available dates; success message; dates are now disabled in the calendar, shown under My bookings | ✅      | ✅     |                      |                          |
| A venue manager can log out                                        | header                 | Can log out; redirected; the header now shows Login and Register                                             | ❌      | ❌     | See B7 in bug report | B7 fixed and retested ✅ |

## Error cases

| Case                  | Steps                                                                                          | Expected result                                                    | Desktop | Mobile | Bug                  | Notes                    |
| --------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------- | ------ | -------------------- | ------------------------ |
| Wrong login           | Log in with the wrong password                                                                 | Clear error message; stays on the login page                       | ✅      | ✅     |                      |                          |
| Invalid register form | Use a non-student email, a short password, mistmatch passwords, and a name with spaces         | An error under each field; focus moves to the first error          | ✅      | ✅     |                      |                          |
| Name already taken    | Use a name that is already registered                                                          | The API error is shown                                             | ✅      | ✅     |                      |                          |
| Invalid venue form    | Leave the name empty, set price 0, use an image URL without http                               | An error under each field; nothing is sent                         | ✅      | ✅     |                      |                          |
| Booked dates          | Try to select a range across booked dates                                                      | Not possible, or a clear message is shown                          | ✅      | ✅     |                      |                          |
| Too many guests       | Try more guests than maxGuests                                                                 | The + button disables at the maxGuests limit                       | ✅      | ✅     |                      |                          |
| Checkout day          | Book a stay that starts on another booking's end date                                          | The checkout day can be picked as the start date of a new booking. | ❌      | ❌     | See B8 in bug report | B8 fixed and retested ✅ |
| Broken avatar URL     | Save a non-image URL as the avatar                                                             | the API error is shown; initials stay                              | ✅      | ✅     |                      |                          |
| Protected pages       | Open `/profile` and `/venues/create` without being logged in, try to edit someone else's venue | Redirected to the login page, or a "not allowed" message is shown  | ❌      | ❌     | See B9 in bug report | B9 fixed and retested ✅ |
| No network            | DevTools --> Offline, then load venues                                                         | "Could not reach server" message                                   | ✅      | ✅     |                      |                          |

## Accessibility and responsive checks

| Check                                                  | Expected result                                              | Result                                                                                                                                                                                                                   | Notes |
| ------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----- |
| Keyboard only: menu, search, calendar, booking, popups | Everything is reachable; focus is visible; Esc closes popups | ✅ Menu, search, calendar, booking and popups all reachable with Tab, Space and Enter. Focus is always visible, and Esc closes popups.                                                                                   |       |
| Lighthouse accessibility score (home, venue, profile)  | 90+                                                          | ✅ 98 to 100, all 100 after fixes. See Lighthouse report below.                                                                                                                                                          |       |
| W3C HTML validator                                     | No errors                                                    | ✅ No errors. Only info messages about trailing slashes on void elements, which React/Next.js generates.                                                                                                                 |       |
| WAVE on the main pages                                 | No errors                                                    | ✅ 0 errors and 0 alerts on all main pages, AIM score 10/10. One contrast error on the home hero heading was a false positive (white text on a dark image overlay), fixed by adding a navy background colour to the hero |       |
| 375px, 768px, 1024px viewport widths                   | No horizontal scroll; nothing cut off                        | ✅ Checked at 375, 768, 1024px. Fixed in B10 in bug report                                                                                                                                                               |       |

---

## Lighthouse

Ran in Chrome DevTools in an incognito window, on the deployed site.

Scores from the first run. See Fixed after testing for retest results.

| Page                | Device  | Performance | Accessibility             | Best practices | SEO                       |
| ------------------- | ------- | ----------- | ------------------------- | -------------- | ------------------------- |
| Home `/`            | Desktop | `100`       | `100`                     | `100`          | `100`                     |
| Home `/`            | Mobile  | `89`        | `100`                     | `100`          | `100`                     |
| Venues `/venues`    | Desktop | `98`        | `98` to `100` after fixes | `100`          | `100`                     |
| Venues `/venues`    | Mobile  | `87`        | `98` to `100` after fixes | `100`          | `100`                     |
| Venue `/venues/:id` | Desktop | `98`        | `100`                     | `100`          | `91` to `100` after fixes |
| Venue `/venues/:id` | Mobile  | `89`        | `100`                     | `100`          | `91` to `100` after fixes |
| Profile `/profile`  | Desktop | `98`        | `100`                     | `100`          | `100`                     |
| Profile `/profile`  | Mobile  | `81`        | `98` to `100` after fixes | `100`          | `100`                     |

**Fixed after testing**

| Page                                 | Issue found                                                                            | Fix                                                                           | Result                              |
| ------------------------------------ | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------- |
| Profile `/profile`                   | Layout shift (CLS 0.18): the footer jumped twice while the profile and bookings loaded | Gave the page a minimum height in every loading state                         | Layout shift gone, performance `87` |
| Venue `/venues/:id`                  | SEO 91: missing meta description for a venue without a description                     | Fallback description, and metadata rendered in the `head` (`htmlLimitedBots`) | ✅ SEO 100                          |
| Venues `/venues`, Profile `/profile` | Accessibility 98: headings skipped from `h1` to `h3`                                   | Venue cards use `h2` when they sit directly under the page heading            | ✅ Accessibility 100                |

**Known limitations**

- Mobile performance (87 to 89 after fixes) is mainly limited by venue images. They are user-provided external URLs loaded at full size (up to 9 MB on `/venues`). Future improvement: enable Next.js image optimisation for remote images.
- "Legacy JavaScript" and "Render-blocking requests" come from Next.js defaults and were left as they are.

Downloaded reports: `docs/lighthouse`

---

## Bugs found

| #    | Bug                                                                                                                                                                                                                 | Ticket | Status |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------ |
| #B1  | When searching on `/venues` and clicking on venues link the search stays persistent instead of showing all venues                                                                                                   | #50    | ✅     |
| #B2  | On `/` the search is not live and does not have a button to execute search, this can be confusing for some mobile users. Added search button                                                                        | #51    | ✅     |
| #B3  | Not possible to swipe on the images on mobile devices                                                                                                                                                               | #52    | ✅     |
| #B4  | Missing success message on edit profile page                                                                                                                                                                        | #53    | ✅     |
| #B5  | Missing success message on edit venue                                                                                                                                                                               | #53    | ✅     |
| #B6  | Site broke because of a white space in front of the avatar URL on profile page. Added trimming of the URL before saving and displaying it, and for data already saved.                                              | #54    | ✅     |
| #B7  | Pointer cursor missing on logout button. Added it to global styles                                                                                                                                                  | ➖     | ✅     |
| #B8  | Checkout day booking not allowed by the API                                                                                                                                                                         | #55    | ✅     |
| #B9  | `/venues/create` only showed a generic error message. Changed it so non-logged in users get a link to login page, and Customers are informed that they cannot create venues                                         | #56    | ✅     |
| #B10 | At 768px the profile used two columns too early, so booking cards were squeezed. The footer and the manager card buttons were cramped too. Moved the two-column layout to 1024px, and stopped the buttons wrapping. | ➖     | ✅     |
