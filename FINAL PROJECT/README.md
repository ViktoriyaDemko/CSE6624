# CSE6624 Exam Project: La Crème
Student: VIKTORIYA DEMKO
ID: 070429651336
Group: CSE6624
Niche: 1 - Specialty coffee cafe near Kok-Tobe
Seed: Hue=21, Accent=65
Watermark: CSE6624 | VIKTORIYA DEMKO | 070429651336 | Coffee near Kok-Tobe

## Seed
Surname letter D, so L = 4. Accent = (21 + 40 + 4) mod 360 = 65.

## How to run
Unzip and open `html/index.html` by double-click or with VS Code Live Server.
Internet is needed for Bootstrap, the Google font and the QR library (CDN).

## Pages
- `html/index.html`: hero, open/closed status, feature cards, values, FAQ
- `html/promodeals.html`: offers carousel
- `html/menu.html`: menu with search, category filter and "Add" buttons
- `html/contact.html`: contact form with validation
- `html/cart.html`: cart with quantities, total and order QR code

## Features
- Search and category filter (`js/common.js`)
- Cart saved in localStorage (`js/common.js`, `js/cart.js`)
- FAQ accordion and open/closed status (`js/index.js`)
- Form validation with text errors and success message (`js/contact.js`); demo only, nothing is sent
- Order QR code containing plain text (not a payment)
- Seed colors as CSS variables, mobile-first CSS, Flexbox and Grid

## AI tools used
AI helper used to review the code, fix bugs (QR code, search, email.js), rework the responsive CSS and Bootstap.

## Image sources
`home.jpg` is used from open source.
`promo1.jpg`, `promo2.jpg`, `promo3.jpg`, `promo4.jpg` are handmade.
All other photos are taken from Drinket company.

## Screenshots
`contact form.png` - screenshot of the contact form displayed on the website.
`email.jpeg` - screenshot of the email successfully received after submitting the contact form on contact.html using email.js.
`laptop screen.png` - screenshot showing the website layout and appearance on a laptop screen.
`iPhone 16 Pro Max_440 956.png` - screenshot demonstrating the responsive website design on an iPhone 16 Pro Max.
`iPad Pro 13_1032 1376.png` - screenshot demonstrating the responsive website design on an iPad Pro 13-inch.