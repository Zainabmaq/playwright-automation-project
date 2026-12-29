# Daraz.pk Playwright tests

This project tests the Daraz.pk website automatically. I made it with Playwright and JavaScript, and I used the Page Object Model (POM) to keep the code in order.

When you run it, a browser opens, goes to Daraz, searches for "electronics" and checks the results by itself.

## What it tests

1. The homepage opens.
2. Searching for "electronics" shows at least one product.
3. The first brand in the filter list can be selected and the results change.
4. The price filter works. Every price on the page should be between Rs. 500 and Rs. 5000.
5. The first product opens, and the test looks for free shipping on its page.

## Files

```
pages/
  HomePage.js
  SearchResultsPage.js
  ProductPage.js
tests/
  daraz.spec.js
playwright.config.js
```

The files in `pages` know where things are on the website, like the search box and the filters. The file in `tests` uses them and checks the results. If Daraz changes a button, I only have to fix it in one place.

## How to run it

Install Node.js first. Then open a terminal in the project folder and run:

```bash
npm install
npx playwright install chromium
npx playwright test
```

To see the report:

```bash
npx playwright show-report
```

## A problem I fixed

The product page test failed at first. Daraz loads the delivery box and then replaces it, so my test was trying to scroll to a box that was already gone. Now the test tries again until the new box is there.

## Good to know

- Many products don't have free shipping. If the first product doesn't have it, the test still passes and adds a note to the report.
- The tests use the real Daraz website, so they can fail if the site changes, the internet is slow or a CAPTCHA appears.
