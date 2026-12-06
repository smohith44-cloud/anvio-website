# TODO_CONTENT.md — Missing Content & Assets Tracker

All items below are currently marked as placeholders in `/src/data/*.js` and must be replaced with verified ANVIO TECH information or real assets before production launch.

## 1. Team Mapping (`/src/data/team.js`)
- All 9 confirmed team members and photos are now populated in `/src/data/team.js` (`Sanjay S`, `Sripavithra Devi M`, `Gowmari Harshini T`, `Tejasri G D`, `Harini A`, `Haritha S`, `Hariprasad H`, `Nithish R`, `Mohith S`).
- Optional LinkedIn URLs are currently `'none'` (hidden in UI until provided).

## 2. Official Contact & Social Details (`/src/data/company.js`)
- `contact.email` — `TODO: add official email`
- `contact.phone` — `TODO: add official phone`
- `contact.location` — `TODO: add office location`
- `contact.socials.linkedin` — `TODO: add LinkedIn URL`
- `contact.socials.instagram` — `TODO: add Instagram URL`
- `contact.socials.other` — `TODO: add other social links`
- Founder / Director info and MSME registration number (optional, if to be displayed publicly)

## 3. Product Assets & Status (`/src/data/products.js`)
- **AptiNexus:**
  - Product logo (`/src/assets/products/aptinexus-logo-placeholder`)
  - Product screenshots (`screenshots: []`)
  - `status: 'TODO: confirm status'`
- **GridSentrix:**
  - Product logo (`/src/assets/products/gridsentrix-logo-placeholder`)
  - Product screenshots (`screenshots: []`)
  - `status: 'TODO: confirm status'`

## 4. Workshop Details (`/src/data/workshops.js`)
- Real posters for **Circuit Voyage** and **C Programming Workshop** are integrated (`src/assets/workshops/*`).
- **Circuit Voyage: A 5-Day Hardware Workshop:**
  - `description`: `Description to be confirmed.`
  - `topics`: `[]` (not provided yet)
  - `logistics`: `Date, venue, and fee to be confirmed.`
- **C Programming Workshop: A 5-Day Programming Workshop:**
  - `description`: `Description to be confirmed.`
  - `topics`: `[]` (not provided yet)
  - `logistics`: `Date, venue, and fee to be confirmed.`

## 5. Projects (`/src/data/projects.js`)
- Currently `[]`; add verified project case studies and images in `/src/assets/projects/`.

## 6. Form Backend Integration (`/src/utils/submitForm.js`)
- Connect Contact and Careers forms to Formspree, EmailJS, or a backend API endpoint.

## 7. Life at ANVIO TECH Gallery (`/src/data/gallery.js`)
- Currently `[]` (hidden on Home until populated); add up to 6 real photos such as team at work, hardware bench, and workshop sessions.

## 8. Founder Message & Intro Video (`/src/data/company.js`)
- `founderMessage` (`{ name, role, quote, photo }`) is currently empty (hidden on Home until `quote` is populated).
- `introVideoUrl` is currently empty (hidden in About hero until a video embed URL is populated).
