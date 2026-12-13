# FitWith Ali: Fitness Coach Landing Page

Live site: https://fitwith-ali.vercel.app

![Desktop and mobile screenshot](screenshots/desktop.png)

## The brief
An online fitness coach needs a page that turns visitors into booked
discovery calls.

## My approach
- One clear action (Book a Free Call) repeated in 9 places
- Proof early: client numbers right under the hero
- Open pricing with a highlighted "Most popular" plan
- FAQ that answers common worries before the form
- Sticky booking button on mobile

## Features
- Fully responsive, built mobile first (320px to 1440px)
- Working booking form with validation (Formspree)
- Optimized WebP images with srcset; Lighthouse scores: Performance 99, Accessibility 100, Best Practices 100, SEO 100 (mobile)
- Accessible: keyboard friendly, labels, alt text, reduced-motion support

![Lighthouse scores](screenshots/lighthouse.png)

<img src="screenshots/mobile.png" alt="Mobile view of the hero" width="320">

## Built with
HTML, CSS, JavaScript. Hosted on Vercel.

## Note
FitWith Ali is a fictional brand. Names, results and reviews are demo
content.

---

## Project files

```
fitwith-ali/
├── index.html            all 11 sections, one h1, skip link, inline Lucide icon sprite
├── css/style.css         brand variables, phone first, breakpoints at 768px and 1024px
├── js/main.js            menu, sticky navbar, fade-ups, count-up, before/after slider,
│                         mobile sticky button, form check + Formspree
├── images/               all WebP (plus og-image.jpg for link previews)
├── favicon.svg, favicon-32.png, apple-touch-icon.png
├── vercel.json           cache headers only, no build settings
└── screenshots/          desktop.png, mobile.png, lighthouse.png
```

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000      # then open http://localhost:8000
```

## Connect the booking form (Formspree, 5 minutes)

1. Make a free account at formspree.io and click **New Form**. Name it "FitWith Ali bookings".
2. Copy the form endpoint, which looks like `https://formspree.io/f/abcdwxyz`.
3. In `index.html`, find `action="https://formspree.io/f/YOUR_FORM_ID"` and paste your endpoint.
4. After deploying, open Formspree → your form → **Settings** → add your Vercel link as an allowed domain.
5. Send one real test from the live site and check your inbox.

Until step 3 is done, the form still checks the fields and shows the thank-you message, but nothing is sent.

## Deploy on Vercel

1. Push this folder to a GitHub repository called `fitwith-ali` (files at the repo root).
2. vercel.com → **Add New → Project** → pick `fitwith-ali` → **Deploy**. No settings needed.
3. Project Settings → **Domains**: rename the free link to `fitwith-ali.vercel.app`
   (if taken, try `fitwithali-coach.vercel.app`).
4. If your link is different from `https://fitwith-ali.vercel.app`, update `og:url` and `og:image`
   in `index.html` and in the top of this README, then push again.
5. Paste the link into WhatsApp to check the preview shows the image, title and description.

Every later push to `main` updates the live site by itself.

## Swapping in real photos

The images in `images/` are illustrated stand-ins drawn for this project, so the page is
complete and fast out of the box. To use real photos from Unsplash or Pexels instead
("fitness coach portrait", "home workout", "man smiling gym", "woman workout home"):

1. Drop each photo into squoosh.app, choose WebP at quality 75.
2. Resize: hero to 1600px and 800px wide (4:5, for example 800 x 1000), about and result photos to
   800px wide (4:5), client faces to 160 x 160.
3. Save them with the same file names, replacing the files in `images/`. No code changes needed.
4. Keep the hero under 150 KB and the others under 60 KB.

## Quality checklist

| Check | Result |
| --- | --- |
| No sideways scrolling at 320, 375, 768, 1024, 1440px | Pass |
| Book a Free Call visible on the first screen on phone and desktop | Pass (bottom of button at 527px on a 320 x 568 phone) |
| Every button goes to the form; every nav link scrolls to its section | Pass (9 buttons, all `#contact`; no broken anchors) |
| Empty fields and wrong email show errors; valid submit shows thanks | Pass |
| Mobile menu opens, closes and works with Tab, Enter and Escape | Pass |
| Lighthouse mobile: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+ | 99 / 100 / 100 / 100 |
| All images WebP with width, height and alt; page under 1.5 MB | Pass (about 150 KB on mobile) |
| No console errors | Pass |
| No `<!--` comments or tool meta tags | Pass |
| Real email arrives from the live site | To do after you add your Formspree ID |
| Link preview and testing on your own phone | To do after deploying |

## Design notes

- **Contrast.** Steel (#6B7280) on Ink is only 3.9:1, below the 4.5:1 minimum for small text, so
  small grey text on dark sections uses a lighter tint of Steel (#A1A8B3, 7.4:1). On Chalk, Steel
  measures 4.49:1, so small text there uses a slightly deeper Steel (#5A616D). Every other color is
  the exact brand hex.
- **Volt never sits on Chalk.** The big step numbers in "How it works" are Volt inside Ink circles,
  so they stay bright without breaking the contrast rule. The "Most popular" card is Ink with a Volt
  border for the same reason.
- **Tablet (768 to 1023px).** Card rows stay stacked and centered so no card is left alone on a
  second row; at 1024px and up they become 3 in a row with the auto-fit grid rule.
- **Form errors** use Alert red (#E5484D), bold, under each field, as the brief asks. Alert is not
  used anywhere else.
- **Social icons** are drawn in the same outline style as Lucide (Lucide no longer ships brand logos).
