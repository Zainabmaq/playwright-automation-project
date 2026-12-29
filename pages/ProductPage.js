export class ProductPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('h1.pdp-mod-product-badge-title');
    this.deliveryBox = page.locator('.pdp-block__delivery-seller');
    this.freeShipping = this.deliveryBox
      .locator('.delivery__option')
      .filter({ hasText: /free/i })
      .first();
  }

  async hasFreeShipping() {
    try {
      await this.freeShipping.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}