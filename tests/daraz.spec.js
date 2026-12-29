import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { SearchResultsPage } from '../pages/SearchResultsPage.js';
import { ProductPage } from '../pages/ProductPage.js';

test('homepage loads', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  await expect(page).toHaveTitle(/Daraz/i);
  await expect(home.searchBox).toBeVisible();
});

test.describe('electronics search', () => {
  let results;

  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    results = new SearchResultsPage(page);
    await home.open();
    await home.search('electronics');
    await expect(page).toHaveURL(/q=electronics/);
    await expect(results.cards.first()).toBeVisible();
  });

  test('shows products', async () => {
    expect(await results.getProductCount()).toBeGreaterThan(0);
  });

  test('brand filter', async ({ page }) => {
    const oldUrl = page.url();
    await results.applyFirstBrand();
    await expect(page).not.toHaveURL(oldUrl);
    await expect(results.checkedBrand).toHaveCount(1);
    await expect(results.cards.first()).toBeVisible();
  });

  test('price filter 500-5000', async ({ page }) => {
    await results.applyPriceRange(500, 5000);
    await expect(page).toHaveURL(/price=500-5000/);
    await expect(async () => {
      const prices = await results.getPrices();
      expect(prices.length).toBeGreaterThan(0);
      expect(prices.every((p) => p >= 500 && p <= 5000)).toBe(true);
    }).toPass({ timeout: 15000 });
  });

    test('product page and free shipping', async ({ page }) => {
    await results.openFirstProduct();
    const product = new ProductPage(page);

    await expect(page).toHaveURL(/\/products\//);
    await expect(product.title).toBeVisible();

    await expect(async () => {
    await product.deliveryBox.scrollIntoViewIfNeeded({ timeout: 3000 });
    await expect(product.deliveryBox).toContainText(/delivery/i, { timeout: 3000 });
    }).toPass({ timeout: 20000 });

    if (await product.hasFreeShipping()) {
      await expect(product.freeShipping).toBeVisible();
    } else {
      test.info().annotations.push({
        type: 'note',
        description: 'Free shipping not available on this product',
      });
    }
  });
});