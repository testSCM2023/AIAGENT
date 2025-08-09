import { test, expect } from '@playwright/test';

test('Login, add iPhone X to cart, and verify checkout', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Fill in login credentials
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');
  await page.click('#signInBtn');

  // Wait for navigation after login
  await page.waitForURL('**/shop');

  // Select iPhone X product and add to cart
  const productName = 'iphone X';
  // Find the product card and click its Add button
  const productCard = page.locator('.card:has(.card-title:has-text("' + productName + '"))');
  await expect(productCard).toBeVisible();
  await productCard.locator('text=Add').click();

  // Go to cart
  await page.click('a.nav-link.btn.btn-primary');
  
  // Wait for cart page to be ready
  await page.waitForLoadState('networkidle');

  // Debug: Print current URL
  console.log('Current URL:', page.url());

  // Wait for cart table to be visible and check its content
  await page.waitForSelector('.table-hover', { timeout: 10000 });
  
  // Debug: Print all table content
  //const tableContent = await page.locator('.table-hover').textContent();
//  console.log('Cart table content:', tableContent);

  // More specific product selector
  const cartProduct = page.locator('.media-heading a', { hasText: productName });
  await expect(cartProduct).toBeVisible({ timeout: 10000 });

  // Debug: Log if product is found
  console.log('Product found in cart:', await cartProduct.isVisible());

  // Click checkout
  await page.locator('button:has-text("Checkout")').click();
  await page.waitForLoadState('networkidle');

  // Wait for and click purchase button
  const purchaseButton = page.locator('.btn-success:has-text("Purchase")');
  await purchaseButton.waitFor({ state: 'visible', timeout: 10000 });
  await purchaseButton.click();

  // Wait for and verify thank you message
  const thankYouMsg = page.locator('.alert-success');
  await expect(thankYouMsg).toBeVisible();
  const successMsg = await page.locator('.alert-success').textContent();
  console.log(successMsg?.trim());
});
