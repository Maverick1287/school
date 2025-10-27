const { test, expect } = require('@playwright/test');

test.describe('Student Login', () => {
  test('should successfully login as a student', async ({ page }) => {
    // Navigate to the login page
    await page.goto('/');
    
    // Wait for the page to load and check for the School Management System title
    await expect(page.getByRole('heading', { name: 'School Management System' })).toBeVisible();
    
    // Verify we're on the login page
    await expect(page.getByRole('heading', { name: 'Sign in to your account' })).toBeVisible();
    
    // Fill in the student credentials
    await page.fill('#username', 'student1');
    await page.fill('#password', 'password123');
    
    // Take a screenshot before login
    await page.screenshot({ path: 'tests/screenshots/before-login.png', fullPage: true });
    
    // Click the Sign In button
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Wait for navigation to dashboard
    await page.waitForURL('**/dashboard', { timeout: 10000 });
    
    // Verify successful login by checking for dashboard elements
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Take a screenshot after login
    await page.screenshot({ path: 'tests/screenshots/after-login.png', fullPage: true });
    
    console.log('✓ Successfully logged in as student1');
  });

  test('should display error message with invalid credentials', async ({ page }) => {
    // Navigate to the login page
    await page.goto('/');
    
    // Fill in invalid credentials
    await page.fill('#username', 'invaliduser');
    await page.fill('#password', 'wrongpassword');
    
    // Click the Sign In button
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Wait for error message to appear
    await expect(page.getByText('Invalid username or password')).toBeVisible({ timeout: 5000 });
    
    // Verify we're still on the login page
    await expect(page.getByRole('heading', { name: 'Sign in to your account' })).toBeVisible();
    
    console.log('✓ Error message displayed correctly for invalid credentials');
  });

  test('should verify demo accounts are displayed', async ({ page }) => {
    // Navigate to the login page
    await page.goto('/');
    
    // Verify demo accounts section is visible
    await expect(page.getByText('Demo Accounts:')).toBeVisible();
    await expect(page.getByText('Student: student1 / password123')).toBeVisible();
    await expect(page.getByText('Teacher: teacher1 / password123')).toBeVisible();
    await expect(page.getByText('Parent: parent1 / password123')).toBeVisible();
    
    console.log('✓ Demo accounts information is displayed');
  });

  test('should fill username and password fields correctly', async ({ page }) => {
    // Navigate to the login page
    await page.goto('/');
    
    // Get the input fields
    const usernameInput = page.locator('#username');
    const passwordInput = page.locator('#password');
    
    // Verify fields are empty initially
    await expect(usernameInput).toHaveValue('');
    await expect(passwordInput).toHaveValue('');
    
    // Fill in the student credentials
    await usernameInput.fill('student1');
    await passwordInput.fill('password123');
    
    // Verify fields contain the correct values
    await expect(usernameInput).toHaveValue('student1');
    await expect(passwordInput).toHaveValue('password123');
    
    console.log('✓ Form fields can be filled correctly');
  });
});
