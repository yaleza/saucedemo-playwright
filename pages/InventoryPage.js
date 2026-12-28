export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.prices = page.getByTestId('inventory-item-price');
    this.sort = page.getByTestId('product-sort-container');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  product(name) {
    return this.items.filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  async addProducts(names) {
    for (const name of names) {
      await this.product(name).getByRole('button', { name: 'Add to cart' }).click();
    }
  }

  async sortByLowestPrice() {
    await this.sort.selectOption('lohi');
  }

  async openCart() {
    await this.cartLink.click();
  }
}
