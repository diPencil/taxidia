import { test, expect } from '@playwright/test';

test.describe('Search Flow', () => {
  test('should perform hotel search and display results', async ({ page }) => {
    // Navigate to home page
    await page.goto('/');
    
    // Check if search form is visible
    await expect(page.locator('form')).toBeVisible();
    
    // Fill in search form
    await page.fill('input[placeholder*="Destination"]', 'Paris, France');
    
    // Set check-in date (today + 7 days)
    const checkInDate = new Date();
    checkInDate.setDate(checkInDate.getDate() + 7);
    const checkInString = checkInDate.toISOString().split('T')[0];
    await page.fill('input[type="date"]', checkInString);
    
    // Set check-out date (today + 10 days)
    const checkOutDate = new Date();
    checkOutDate.setDate(checkOutDate.getDate() + 10);
    const checkOutString = checkOutDate.toISOString().split('T')[0];
    await page.fill('input[type="date"]:nth-of-type(2)', checkOutString);
    
    // Set guests
    await page.fill('input[type="number"]', '2');
    
    // Set rooms
    await page.fill('input[type="number"]:nth-of-type(2)', '1');
    
    // Submit search
    await page.click('button[type="submit"]');
    
    // Should navigate to search results
    await expect(page).toHaveURL(/search/);
    
    // Should show search results
    await expect(page.locator('h1')).toContainText('Hotels in Paris, France');
  });

  test('should filter search results', async ({ page }) => {
    // Navigate to search results (assuming we have results)
    await page.goto('/search?destination=Paris&checkIn=2024-01-15&checkOut=2024-01-18&guests=2&rooms=1');
    
    // Wait for results to load
    await page.waitForSelector('[data-testid="search-results"]', { timeout: 10000 });
    
    // Apply price filter
    const priceSlider = page.locator('input[type="range"]');
    await priceSlider.fill('200');
    
    // Apply star rating filter
    await page.check('input[type="checkbox"][value="4"]');
    
    // Should show filtered results
    await expect(page.locator('[data-testid="hotel-card"]')).toHaveCount({ min: 1 });
  });

  test('should display map view', async ({ page }) => {
    await page.goto('/search?destination=Paris&checkIn=2024-01-15&checkOut=2024-01-18&guests=2&rooms=1');
    
    // Wait for results
    await page.waitForSelector('[data-testid="search-results"]');
    
    // Toggle map view
    await page.click('button[data-testid="map-toggle"]');
    
    // Should show map
    await expect(page.locator('[data-testid="map-container"]')).toBeVisible();
  });

  test('should show loading state during search', async ({ page }) => {
    await page.goto('/');
    
    // Fill search form
    await page.fill('input[placeholder*="Destination"]', 'London, UK');
    await page.fill('input[type="date"]', '2024-01-15');
    await page.fill('input[type="date"]:nth-of-type(2)', '2024-01-18');
    await page.fill('input[type="number"]', '2');
    await page.fill('input[type="number"]:nth-of-type(2)', '1');
    
    // Submit and check for loading state
    await page.click('button[type="submit"]');
    
    // Should show loading skeleton
    await expect(page.locator('[data-testid="loading-skeleton"]')).toBeVisible();
  });
});
