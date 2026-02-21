import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('should complete OTP authentication flow', async ({ page }) => {
    // Navigate to OTP page
    await page.goto('/auth/otp');
    
    // Check if we're on the OTP page
    await expect(page.locator('h2')).toContainText('Login or Sign Up');
    
    // Fill in email
    await page.fill('input[placeholder*="email"]', 'test@example.com');
    
    // Click send OTP button
    await page.click('button[type="submit"]');
    
    // Wait for OTP verification step
    await expect(page.locator('h2')).toContainText('Verify OTP');
    await expect(page.locator('p')).toContainText('An OTP has been sent to test@example.com');
    
    // Fill in OTP code
    await page.fill('input[placeholder*="Enter 6-digit code"]', '123456');
    
    // Click verify button
    await page.click('button[type="submit"]');
    
    // Should redirect to dashboard (or show error in test environment)
    await expect(page).toHaveURL(/dashboard/);
  });

  test('should show validation errors for invalid input', async ({ page }) => {
    await page.goto('/auth/otp');
    
    // Try to submit without email
    await page.click('button[type="submit"]');
    
    // Should show validation error
    await expect(page.locator('text=Email or phone is required')).toBeVisible();
  });

  test('should allow resending OTP', async ({ page }) => {
    await page.goto('/auth/otp');
    
    // Fill in email and send OTP
    await page.fill('input[placeholder*="email"]', 'test@example.com');
    await page.click('button[type="submit"]');
    
    // Wait for verification step
    await expect(page.locator('h2')).toContainText('Verify OTP');
    
    // Click resend OTP
    await page.click('text=Resend OTP');
    
    // Should go back to request step
    await expect(page.locator('h2')).toContainText('Login or Sign Up');
  });
});
