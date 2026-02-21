import { test, expect } from '@playwright/test';

test.describe('User Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Mock authentication - in a real test, you'd set up proper auth
    await page.goto('/dashboard');
  });

  test('should display user dashboard', async ({ page }) => {
    // Should show dashboard navigation
    await expect(page.locator('nav')).toBeVisible();
    
    // Should show user info
    await expect(page.locator('[data-testid="user-info"]')).toBeVisible();
  });

  test('should navigate to bookings page', async ({ page }) => {
    await page.click('a[href="/dashboard/bookings"]');
    
    await expect(page).toHaveURL(/bookings/);
    await expect(page.locator('h1')).toContainText('My Bookings');
  });

  test('should navigate to balance page', async ({ page }) => {
    await page.click('a[href="/dashboard/balance"]');
    
    await expect(page).toHaveURL(/balance/);
    await expect(page.locator('h1')).toContainText('Balance');
  });

  test('should navigate to profile page', async ({ page }) => {
    await page.click('a[href="/dashboard/profile"]');
    
    await expect(page).toHaveURL(/profile/);
    await expect(page.locator('h1')).toContainText('Profile');
  });

  test('should show booking history', async ({ page }) => {
    await page.goto('/dashboard/bookings');
    
    // Should show bookings list
    await expect(page.locator('[data-testid="bookings-list"]')).toBeVisible();
    
    // Should show booking cards
    await expect(page.locator('[data-testid="booking-card"]')).toHaveCount({ min: 0 });
  });

  test('should allow booking cancellation', async ({ page }) => {
    await page.goto('/dashboard/bookings');
    
    // Find a cancellable booking
    const cancelButton = page.locator('button:has-text("Cancel")').first();
    
    if (await cancelButton.isVisible()) {
      await cancelButton.click();
      
      // Should show confirmation dialog
      await expect(page.locator('[data-testid="cancel-dialog"]')).toBeVisible();
      
      // Confirm cancellation
      await page.click('button:has-text("Confirm Cancel")');
      
      // Should show success message
      await expect(page.locator('text=Booking cancelled successfully')).toBeVisible();
    }
  });

  test('should display balance information', async ({ page }) => {
    await page.goto('/dashboard/balance');
    
    // Should show current balance
    await expect(page.locator('[data-testid="current-balance"]')).toBeVisible();
    
    // Should show transaction history
    await expect(page.locator('[data-testid="transaction-history"]')).toBeVisible();
  });

  test('should allow profile editing', async ({ page }) => {
    await page.goto('/dashboard/profile');
    
    // Edit name
    await page.fill('input[name="name"]', 'John Updated');
    
    // Edit email
    await page.fill('input[name="email"]', 'john.updated@example.com');
    
    // Save changes
    await page.click('button:has-text("Save Changes")');
    
    // Should show success message
    await expect(page.locator('text=Profile updated successfully')).toBeVisible();
  });
});
