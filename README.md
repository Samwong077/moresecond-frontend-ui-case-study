# MoreSecond — Frontend E-Commerce UI Case Study (Static Demo)

**University team project | Frontend-focused portfolio demonstration**

This repository preserves the original MoreSecond HTML, CSS, JavaScript and image assets. The original application relied on a backend that is no longer available. A **separate static demo layer** (`js/demo.js` and `css/demo.css`) has been added so visitors can browse sample products and use a simulated shopping cart on GitHub Pages.

## What the demo does
- Displays sample product cards using images retained in the repository
- Shows category pages and basic filtering/search where available
- Adds and removes items in a browser-local demo cart, including quantity changes and subtotal
- Clearly identifies account login and checkout as **unavailable demo-only features**

## Important limitations
- Sample names, categories and prices are **demonstration data**, not recovered production records
- No backend, real authentication, inventory, payment processing or real orders
- Cart uses browser `localStorage` only; it is not shared between devices
- External CSS/JavaScript dependencies use CDNs and require internet access
- Original source files are retained under `js/`, but the old backend-dependent scripts are not executed by the static demo

## Run locally
Open `index.html` in a browser, or serve the folder using `python -m http.server 8000` and visit `http://localhost:8000/`.

## Publish with GitHub Pages
Go to **Settings → Pages → Deploy from a branch → main / (root)** and save. GitHub will show the published URL after deployment. Test the site after publishing.

## Original contribution and provenance
This is an archived university team project. The static demo changes were prepared after the original backend became unavailable; they should not be represented as original coursework or commercial production experience. The project is intended to demonstrate and discuss frontend structure and UI decisions, not a complete deployed e-commerce platform.
