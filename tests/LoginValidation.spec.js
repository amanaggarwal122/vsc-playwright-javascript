const { test, expect } = require('@playwright/test');

/*
ISSUES ENCOUNTERED AND FIXES APPLIED:

Issue 1: Multiple H1 Elements (Strict Mode Violation)
- Problem: The page had 8 different h1 elements, and Playwright couldn't determine which one to validate
- Error: "strict mode violation: locator('h1') resolved to 8 elements"
- Fix: Changed from generic 'h1' selector to specific 'h1.login-title' to target only the login heading

Issue 2: Invalid Navbar Element After Login
- Problem: The '.navbar-brand' element doesn't exist on the dashboard page after successful login
- Error: "Timed out 5000ms waiting for expect(locator).toBeVisible() - element(s) not found"
- Fix: Removed '.navbar-brand' validation and replaced with '[routerlink*='cart']' which exists on dashboard

Issue 3: Multiple Card Body Elements (Strict Mode Violation)
- Problem: The dashboard has 3 product cards, all with '.card-body' class, causing strict mode violation
- Error: "strict mode violation: locator('.card-body') resolved to 3 elements"
- Fix: Added '.first()' to check only the first product card instead of all cards simultaneously
*/

test('Login Validation Test', async ({ page }) => {
  // 1) Go to URL: https://rahulshettyacademy.com/client/#/auth/login
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  
  // 2) Validate that you are on correct page
  await expect(page).toHaveTitle(/Let's Shop/);
  await expect(page.locator('h1.login-title')).toHaveText('Log in');
  
  // 3) Provide username as: test@amantest.com
  await page.locator('#userEmail').fill('test@amantest.com');
  
  // 4) Provide Password as: Test@123
  await page.locator('#userPassword').fill('Test@123');
  
  // 5) Click on 'Login' button
  await page.locator("[value='Login']").click();
  
  // Wait for navigation after login
  await page.waitForLoadState('networkidle');
  
  // 6) Validate you are on correct page after login
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.locator('.card-body').first()).toBeVisible();
  await expect(page.locator("[routerlink*='cart']")).toBeVisible();
  
  console.log('Login validation test completed successfully');
});
