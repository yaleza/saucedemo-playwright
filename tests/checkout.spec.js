import { test, expect } from '../fixtures/test.js';
import { products, customer } from '../data/testData.js';
import { priceToCents, sumPrices } from '../utils/prices.js';

test('customer completes checkout with the correct total', async ({
  signedIn, cartPage, checkoutPage,
}) => {
  await test.step('Select products and open checkout', async () => {
    const names = [products.backpack, products.bikeLight];
    await signedIn.addProducts(names);
    await signedIn.openCart();
    await expect(cartPage.itemNames).toHaveText(names);
    await cartPage.checkout();
  });

  await test.step('Fill customer information and verify prices', async () => {
    await checkoutPage.enterCustomer(customer);
    await expect(checkoutPage.itemPrices).toHaveCount(2);
    await expect(checkoutPage.total).toBeVisible();

    const prices = await checkoutPage.itemPrices.allTextContents();
    const expectedSubtotal = sumPrices(prices);
    expect(priceToCents(await checkoutPage.subtotal.innerText())).toBe(expectedSubtotal);
    const tax = priceToCents(await checkoutPage.tax.innerText());
    expect(priceToCents(await checkoutPage.total.innerText())).toBe(expectedSubtotal + tax);
  });

  await test.step('Finish the order', async () => {
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});

test('checkout rejects a missing first name', async ({ signedIn, cartPage, checkoutPage }) => {
  await signedIn.addProducts([products.backpack]);
  await signedIn.openCart();
  await cartPage.checkout();
  await checkoutPage.enterCustomer({ ...customer, firstName: '' });
  await expect(checkoutPage.error).toContainText('First Name is required');
});
