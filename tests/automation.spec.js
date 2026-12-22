<<<<<<< HEAD

const { test, expect } = require('@playwright/test');

test('Search and filter products', async ({ page }) => {

  test.setTimeout(180000);

  // Step 1: Open website
  await page.goto('https://www.automationexercise.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  console.log('Step 1: Website opened successfully');

  // Step 2: Open Products page
  await page.locator('a[href="/products"]').first().click();

  await expect(page).toHaveURL(/products/, {
    timeout: 15000
  });

  console.log('Step 2: Products page opened');

  // Step 3: Search for a product
  await expect(page.locator('#search_product')).toBeVisible();

  await page.locator('#search_product').fill('Blue Top');
  await page.locator('#submit_search').click();

  console.log('Step 3: Searching for Blue Top');

  // Step 4: Verify search results
  const products = page.locator('.productinfo');

  await expect(products.first()).toBeVisible({
    timeout: 15000
  });

  const productNames = await page.locator('.productinfo p').allInnerTexts();

  console.log('Search Results:');

  for (const name of productNames) {
    console.log(name);
  }

  // Step 5: Apply Polo brand filter
  const poloBrand = page.locator('a[href="/brand_products/Polo"]');

  await expect(poloBrand).toBeVisible({
    timeout: 15000
  });

  await poloBrand.click();

  await expect(page).toHaveURL(/brand_products\/Polo/, {
    timeout: 15000
  });

  console.log('Step 4: Polo brand filter applied');

  // Step 6: Verify brand-filtered results
  await expect(page.locator('.title')).toContainText('Brand');

  const brandProducts = page.locator('.productinfo');

  await expect(brandProducts.first()).toBeVisible();

  console.log('Step 5: Brand-filtered products displayed');

  // Step 7: Verify price range
  const priceRange = { min: 0, max: 1000 };

  const prices = await page.locator('.productinfo h2').allInnerTexts();

  console.log('Step 6: Checking product prices');

  let matchingProducts = 0;

  for (const priceText of prices) {

    const price = Number(priceText.replace(/[^\d.]/g, ''));

    if (price >= priceRange.min && price <= priceRange.max) {

      matchingProducts++;

      console.log('Matching price: ' + priceText);

    }
  }

  expect(matchingProducts).toBeGreaterThan(0);

  console.log('Step 7: Price range verification completed');

  console.log('----------------------------------');
  console.log('TEST COMPLETED SUCCESSFULLY');
  console.log('----------------------------------');

});
=======

const { test, expect } = require('@playwright/test');

test('Search and filter products', async ({ page }) => {

  test.setTimeout(180000);

  // Step 1: Open website
  await page.goto('https://www.automationexercise.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  console.log('Step 1: Website opened successfully');

  // Step 2: Open Products page
  await page.locator('a[href="/products"]').first().click();

  await expect(page).toHaveURL(/products/, {
    timeout: 15000
  });

  console.log('Step 2: Products page opened');

  // Step 3: Search for a product
  await expect(page.locator('#search_product')).toBeVisible();

  await page.locator('#search_product').fill('Blue Top');
  await page.locator('#submit_search').click();

  console.log('Step 3: Searching for Blue Top');

  // Step 4: Verify search results
  const products = page.locator('.productinfo');

  await expect(products.first()).toBeVisible({
    timeout: 15000
  });

  const productNames = await page.locator('.productinfo p').allInnerTexts();

  console.log('Search Results:');

  for (const name of productNames) {
    console.log(name);
  }

  // Step 5: Apply Polo brand filter
  const poloBrand = page.locator('a[href="/brand_products/Polo"]');

  await expect(poloBrand).toBeVisible({
    timeout: 15000
  });

  await poloBrand.click();

  await expect(page).toHaveURL(/brand_products\/Polo/, {
    timeout: 15000
  });

  console.log('Step 4: Polo brand filter applied');

  // Step 6: Verify brand-filtered results
  await expect(page.locator('.title')).toContainText('Brand');

  const brandProducts = page.locator('.productinfo');

  await expect(brandProducts.first()).toBeVisible();

  console.log('Step 5: Brand-filtered products displayed');

  // Step 7: Verify price range
  const priceRange = { min: 0, max: 1000 };

  const prices = await page.locator('.productinfo h2').allInnerTexts();

  console.log('Step 6: Checking product prices');

  let matchingProducts = 0;

  for (const priceText of prices) {

    const price = Number(priceText.replace(/[^\d.]/g, ''));

    if (price >= priceRange.min && price <= priceRange.max) {

      matchingProducts++;

      console.log('Matching price: ' + priceText);

    }
  }

  expect(matchingProducts).toBeGreaterThan(0);

  console.log('Step 7: Price range verification completed');

  console.log('----------------------------------');
  console.log('TEST COMPLETED SUCCESSFULLY');
  console.log('----------------------------------');

});
>>>>>>> 4086429fde8ebb176b1010d1805d36eb1e974246
