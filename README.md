# Contractor / Renovation Landing Page Template

A single-page website for general contractors, renovation companies, and
home-improvement businesses. Built with plain HTML, CSS, and JavaScript —
no build tools, no frameworks, no dependencies to install.

**Demo content:** "Harlow & Vance Builders" — replace with your business
details using the guide below.

---

## What's included

```
index.html   → page structure and content
style.css    → all styling, theme colors, layout
script.js    → mobile menu, form handling, scroll animation
README.md    → this file
```

## Getting started

1. Unzip the folder.
2. Open `index.html` in a browser to preview it locally — that's it, no
   installation needed.
3. Edit the files in any text editor (VS Code, Sublime, even Notepad).

---

## Customizing content

Open `index.html` and update:

| What | Where to look |
|---|---|
| Business name | `<title>` tag, `.logo-text`, footer |
| Phone number | Search for `555-123-4567` (appears 3 times) |
| Email address | Search for `hello@harlowvance.example` |
| Address | `.footer-contact` section near the bottom |
| License number | `.footer-brand` paragraph |
| Services (4 items) | `<section class="services">` — each `.spec-row` block |
| Process steps | `<section class="process">` — each `<li>` in `.process-list` |
| Testimonial | `<section class="field-note">` |
| Stats in trust bar | `.trust-bar` section (200+ projects, 14 years, etc.) |

## Customizing colors

All colors live in one place at the top of `style.css`:

```css
:root {
  --navy:   #0F2A3D;   /* dark background sections */
  --paper:  #F5F1E8;   /* light background */
  --ink:    #2B2620;   /* body text */
  --amber:  #E0A23D;   /* buttons, accents, links */
  --copper: #9C6B3E;   /* dividers, small labels */
}
```

Change these six values and the whole page re-themes — buttons, hover
states, and section backgrounds all reference these variables.

## Swapping in real photos

The three blocks under "Recent work" (`.work-card-a`, `.work-card-b`,
`.work-card-c` in `style.css`) currently use CSS gradients as placeholders.
To use real photos instead:

1. Add your images to an `images/` folder next to `index.html`.
2. In `index.html`, change each:
   ```html
   <figure class="work-card work-card-a">
   ```
   to:
   ```html
   <figure class="work-card" style="background-image:url('images/kitchen.jpg'); background-size:cover; background-position:center;">
   ```
3. Repeat for the other two cards.

## Making the contact form actually send emails

Right now the form (bottom of the page) just shows a confirmation message
in the browser — it doesn't send anything anywhere. To make it functional,
pick one:

**Option A — Formspree (easiest, free tier available)**
1. Create a free form at [formspree.io](https://formspree.io).
2. In `index.html`, change:
   ```html
   <form class="quote-form" id="quote-form" novalidate>
   ```
   to:
   ```html
   <form class="quote-form" id="quote-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
3. Remove the JavaScript `e.preventDefault()` block in `script.js` (or
   just delete the whole form-handling section) so the browser submits
   normally.

**Option B — your own backend**
Point the form's `action` attribute at your API endpoint and adjust
`script.js` to fit however you're handling submissions.

## Deploying the site (free options)

- **Netlify Drop:** go to [app.netlify.com/drop](https://app.netlify.com/drop)
  and drag the whole folder in. Live in seconds.
- **GitHub Pages:** push the folder to a GitHub repo, then enable Pages in
  the repo settings.
- **Vercel:** import the folder as a new project at vercel.com.

Any of these give you a free `.netlify.app` / `.vercel.app` URL, and you
can point a custom domain at it later.

---

## Browser support

Tested in current Chrome, Firefox, Safari, and Edge. Uses CSS Grid,
`clamp()`, and `aspect-ratio` — all standard in browsers from the last
several years.

## License

This template is licensed for use on unlimited personal or client
projects once purchased. You may not resell or redistribute the
template files themselves as a standalone product.

## Support

Questions about customizing this template? Reach out through the platform
you purchased it on and I'll help you get it running.
