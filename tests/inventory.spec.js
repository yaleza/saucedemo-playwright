import { test, expect } from '../fixtures/test.js';
import { products } from '../data/testData.js';
import { isAscending } from '../utils/prices.js';

test('products are sorted by price from low to high', async ({ signedIn }) => {
  await expect(signedIn.items.first()).toBeVisible();
  await signedIn.sortByLowestPrice();
  await expect(signedIn.sort).toHaveValue('lohi');

  await expect.poll(async () => {
    const prices = await signedIn.prices.allTextContents();
    return prices.length > 1 && isAscending(prices);
  }).toBe(true);
});

test('two selected products appear in the cart', async ({ signedIn, cartPage }) => {
  const names = [products.backpack, products.bikeLight];
  await signedIn.addProducts(names);
  await expect(signedIn.cartBadge).toHaveText('2');
  await signedIn.openCart();
  await expect(cartPage.itemNames).toHaveText(names);
});

test('removing an item updates the cart', async ({ signedIn, cartPage }) => {
  await signedIn.addProducts([products.backpack, products.bikeLight]);
  await signedIn.openCart();
  await cartPage.removeProduct(products.backpack);
  await expect(cartPage.itemNames).toHaveText([products.bikeLight]);
  await expect(cartPage.cartBadge).toHaveText('1');
});
