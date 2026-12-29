export class HomePage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('#q');
  }

  async open() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async search(keyword) {
    await this.searchBox.fill(keyword);
    await this.searchBox.press('Enter');
  }
}