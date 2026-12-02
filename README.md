# Pit Stop

The storefront for Pit Stop, the on-campus parts counter for project teams (ENTR 404, Group 18). It's a static site in plain HTML, CSS and JavaScript at the root of this repo, ready for Vercel. Accounts use Firebase Authentication.

## What's where

```
/                       the website (Vercel serves this folder)
├── index.html          home: hero + live pit board, catalog index, kits, ordering steps, FAQ
├── shop.html           search results: filters, sort, product cards with Add to cart
├── product.html        one page per part (product.html?id=xt60)
├── cart.html           shopping cart: quantities, Delete + Undo, subtotal
├── checkout.html       order form, discount codes, free shipping
├── order.html          send-the-order step + printable itemized order
├── account.html        create account / sign in / reset password / delete (Firebase)
├── privacy.html  terms.html  accessibility.html  404.html
├── website-pitch-deck/ 5-slide pitch deck at /website-pitch-deck (not linked from the site)
├── css/ fonts/ img/ favicon.svg
├── js/catalog.js       products, prices, order email, tax, discount codes (edit this)
├── js/firebase-config.js   Firebase web config for project pitstop-32372
├── js/vendor/firebase-auth.js  Firebase App + Auth SDK, bundled and self-hosted
├── js/site.js  js/shop.js  js/product.js  js/cart.js  js/checkout.js  js/order.js  js/account.js
├── vercel.json         security headers for Vercel
├── firebase.json  .firebaserc   Firebase CLI config (turns on email/password sign-in)
├── docs/               DESIGN.md (design system), CONTENTS.md (what was in the original zips)
└── _source-material/   the original zips (git-ignored, never deployed)
```

`.vercelignore` keeps `docs/`, `_source-material/`, this README and the Firebase files off the live site.

## Run it locally

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy on Vercel

1. Commit and push this repo to GitHub.
2. In Vercel, choose **Add New → Project**, import the repo, and use these settings:
   - **Framework Preset:** Other
   - **Build Command:** none
   - **Output Directory:** `.` (the repo root)
3. Deploy. `vercel.json` adds the security headers.
4. Vercel's preview toolbar loads a script from `vercel.live`, which the site's security policy blocks. Turn it off under Project → Settings → General if it shows console errors on previews. Production isn't affected.

## Accounts (Firebase)

- **Project:** `pitstop-32372` ("PitStop"). The web app "Pit Stop website" was registered with the Firebase CLI.
- **Email/password sign-in** was enabled with `firebase deploy --only auth`, using `firebase.json`. Run that command again if the setting is ever changed in the console.
- **Viewing and removing accounts:** Firebase console → Authentication → Users.
- **Only the account page talks to Firebase.** The header greeting and checkout prefill read a small saved profile instead.
- **Recommended:** in Google Cloud → APIs & Services → Credentials, restrict the web API key to your Vercel domain and `localhost`.

## Discount codes and shipping

- Codes live in `js/catalog.js` under `discountCodes`. **`RISHI`** (any capitalization) is 100% off every item, so the total comes to $0.00.
- Campus delivery and pickup are both free, and checkout shows **Shipping: Free**.

## Pitch deck

`/website-pitch-deck` has 5 slides: title, problem, solution, numbers (from the HW2 forecast) and go-to-market. Use the arrow keys or the buttons; **Print or save as PDF** gives one slide per page. Nothing on the site links to it, and it's marked noindex.

## Final project checklist

| Requirement | Status |
|---|---|
| Live, functioning e-commerce site | ✅ once deployed on Vercel |
| At least 5 pages | ✅ Home, Shop, Product pages, Cart, Checkout, Account, Privacy, Terms, Accessibility |
| Free shipping | ✅ |
| 100%-off discount code `rishi` | ✅ |
| Professional, not a class project | ⚠️ Replace the placeholder order email first (see below); until you do, checkout shows a "Setup needed" notice |
| Complete a checkout **and receive an order confirmation email** | ⚠️ Checkout ends by opening an email to Pit Stop. Nothing emails the *customer* a confirmation yet. That needs an email-sending service (for example EmailJS, or Firebase's Trigger Email extension) |
| About Us and Contact pages | ⚠️ Not yet separate pages. FAQ is a section on the home page; contact is the email in the footer |
| Social media account | ⚠️ Not yet linked; add it to the footer |
| Email marketing platform | ⚠️ Not yet (for example a Mailchimp signup form) |
| 2–3 apps or integrations | ⚠️ 1 so far (Firebase Authentication). Email marketing and order emails would make 3 |

The assignment's instructions are written around a Wix trial. Confirm with the professor that a custom site on Vercel is acceptable.

## Before launch

1. **Set the order email.** Run:
   ```sh
   grep -rl --exclude=README.md --exclude-dir=_source-material --exclude-dir=docs 'orders@example.com' . | xargs sed -i '' 's/orders@example\.com/YOUR-INBOX@umich.edu/g'
   ```
2. **Kit prices** cost more than their contents bought separately ($20 vs $15, and $25 vs $23). Adjust them in `js/catalog.js`.
3. **Confirm the stated policies:** free delivery, 14-day returns, 7-day pickup hold, "Invoice my org" (this needs university approval).
4. **Register for Michigan sales tax** before collecting it.
5. **Have the Privacy Policy and Terms reviewed.** They're templates written for how this site works, not legal advice.

## Security and accessibility

- **Strict security policy.** Every page carries a strict Content-Security-Policy, and `vercel.json` adds HTTP headers. Scripts, styles, fonts and images come only from this site. The only outside connection is Firebase Authentication from the account page.
- **No tracking.** There are no cookies, analytics or trackers.
- **User text is never treated as code.** Typed text is inserted as text, never as HTML.
- **Stored data is cleaned.** The cart is sanitized, and orders are re-priced from the catalog.
- **Accessibility target: WCAG 2.2 AA.** Pages were tested with axe-core and keyboard-driven browser tests (107 checks). The account flow was tested end to end against the real Firebase project.

See `docs/DESIGN.md` for the design system.
