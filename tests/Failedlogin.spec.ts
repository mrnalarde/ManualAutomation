import { expect, test } from '@playwright/test';

test('Failed login', async ({ page }) => {

    await page.goto('https://command-center-web-dev-d2huhshgcraufnhf.southeastasia-01.azurewebsites.net/login');
    const welcomeHeading = page.getByRole('heading', { name: 'Welcome' });
    await expect(welcomeHeading).toHaveText('Welcome');

    // Fill in the login form with invalid credentials
    await page.getByTestId('login-email').fill('markiex@mailinator.com');
    await page.getByTestId('login-pass').fill('wrongpassword');
    await page.getByTestId("login-submit").click();
    await expect(page.getByText('Invalid email or password. Please check your credentials and try again.')).toBeVisible();

    //await expect(welcomeHeading).toHaveText('Welcome');
    //Fill in the login form with valid credentials
    await page.getByTestId('login-email').fill('markiex@mailinator.com');
    await page.getByTestId('login-pass').fill('abcdE@123');
    await page.getByTestId('login-submit').click();

    await expect(page).not.toHaveURL(/\/login/, { timeout: 60_000 });
    await page.waitForURL('https://command-center-web-dev-d2huhshgcraufnhf.southeastasia-01.azurewebsites.net/dashboard');
    
})