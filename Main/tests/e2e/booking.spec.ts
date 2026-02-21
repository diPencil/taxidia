import { test, expect } from '@playwright/test';

test.describe('Booking Flow', () => {
  test('should complete full booking flow', async ({ page }) => {
    // Start from hotel details page
    await page.goto('/hotel/1');
    
    // Wait for hotel details to load
    await page.waitForSelector('[data-testid="hotel-details"]');
    
    // Select a room
    await page.click('input[type="radio"][value="room-1"]');
    
    // Click book now button
    await page.click('button:has-text("Book Now")');
    
    // Should navigate to booking page
    await expect(page).toHaveURL(/booking/);
    
    // Fill guest details
    await page.fill('input[name="firstName"]', 'John');
    await page.fill('input[name="lastName"]', 'Doe');
    await page.fill('input[name="email"]', 'john.doe@example.com');
    await page.fill('input[name="phone"]', '+1234567890');
    
    // Fill payer details
    await page.fill('input[name="payer.firstName"]', 'John');
    await page.fill('input[name="payer.lastName"]', 'Doe');
    await page.fill('input[name="payer.email"]', 'john.doe@example.com');
    await page.fill('input[name="payer.phone"]', '+1234567890');
    await page.fill('input[name="payer.address"]', '123 Main St');
    await page.fill('input[name="payer.city"]', 'New York');
    await page.fill('input[name="payer.zipCode"]', '10001');
    await page.fill('input[name="payer.country"]', 'USA');
    
    // Select payment method
    await page.check('input[value="card"]');
    
    // Fill card details (fake payment)
    await page.fill('input[placeholder*="Card Number"]', '4242424242424242');
    await page.fill('input[placeholder*="MM/YY"]', '12/25');
    await page.fill('input[placeholder*="CVC"]', '123');
    
    // Submit booking
    await page.click('button:has-text("Confirm Booking")');
    
    // Should redirect to voucher page
    await expect(page).toHaveURL(/voucher/);
    
    // Should show booking confirmation
    await expect(page.locator('h1')).toContainText('Booking Confirmed');
  });

  test('should validate booking form', async ({ page }) => {
    await page.goto('/booking/1');
    
    // Try to submit without filling required fields
    await page.click('button:has-text("Confirm Booking")');
    
    // Should show validation errors
    await expect(page.locator('text=First name is required')).toBeVisible();
    await expect(page.locator('text=Email is required')).toBeVisible();
  });

  test('should show booking summary', async ({ page }) => {
    await page.goto('/booking/1');
    
    // Should show booking summary
    await expect(page.locator('[data-testid="booking-summary"]')).toBeVisible();
    await expect(page.locator('text=Hotel:')).toBeVisible();
    await expect(page.locator('text=Check-in:')).toBeVisible();
    await expect(page.locator('text=Check-out:')).toBeVisible();
    await expect(page.locator('text=Total:')).toBeVisible();
  });

  test('should handle payment method selection', async ({ page }) => {
    await page.goto('/booking/1');
    
    // Test balance payment method
    await page.check('input[value="balance"]');
    await expect(page.locator('text=Account Balance')).toBeVisible();
    
    // Test BNPL payment method
    await page.check('input[value="bnpl"]');
    await expect(page.locator('text=Buy Now, Pay Later')).toBeVisible();
    
    // Test card payment method
    await page.check('input[value="card"]');
    await expect(page.locator('input[placeholder*="Card Number"]')).toBeVisible();
  });
});
