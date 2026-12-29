export class SearchResultsPage {
  constructor(page) {
    this.page = page;
    this.cards = page.locator('[data-qa-locator="product-item"]');
    this.prices = this.cards.locator('span').filter({ hasText: /^\s*Rs\.\s*[\d,]+\s*$/ });
    this.brandLabels = page.locator('label', {
      has: page.locator('input[businesstype="brand"]'),
    });
    this.checkedBrand = page.locator('input[businesstype="brand"]:checked');
    this.minPrice = page.getByPlaceholder('Min');
    this.maxPrice = page.getByPlaceholder('Max');
    this.applyPrice = this.maxPrice.locator('xpath=following-sibling::button');
  }

  async applyFirstBrand() {
    await this.brandLabels.first().click();
  }

  async applyPriceRange(min, max) {
    await this.minPrice.fill(String(min));
    await this.maxPrice.fill(String(max));
    await this.applyPrice.click();
  }

  async getProductCount() {
    await this.cards.first().waitFor();
    return this.cards.count();
  }

  async getPrices() {
    const texts = await this.prices.allTextContents();
    return texts.map((t) => Number(t.replace(/\D/g, '')));
  }
  
    async openFirstProduct() {
    await this.cards.first().locator('a').first().click();
  }
}