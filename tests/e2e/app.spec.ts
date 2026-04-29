import { test, expect } from '@playwright/test';

test.describe('Habit Tracker app', () => {
  test('shows the splash screen and redirects unauthenticated users to /login', async ({ page }) => {
    await page.goto('/');
    const splash = page.getByTestId('splash-screen');
    await expect(splash).toBeVisible();
    await expect(page).toHaveURL(/.*\/login/);
  });

  test('redirects authenticated users from / to /dashboard', async ({ page }) => {
    await page.goto('/login');
    await page.evaluate(() => {
      localStorage.setItem('habit-tracker-session', JSON.stringify({ userId: 'u1', email: 'test@example.com' }));
    });
    
    await page.goto('/');
    const splash = page.getByTestId('splash-screen');
    await expect(splash).toBeVisible();
    await expect(page).toHaveURL(/.*\/dashboard/);
  });

  test('prevents unauthenticated access to /dashboard', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/.*\/login/);
  });

  test('signs up a new user and lands on the dashboard', async ({ page }) => {
    await page.goto('/signup');
    await page.getByTestId('auth-signup-email').fill('new@example.com');
    await page.getByTestId('auth-signup-password').fill('password123');
    await page.getByTestId('auth-signup-submit').click();
    await expect(page).toHaveURL(/.*\/dashboard/);
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
  });

  test('logs in an existing user and loads only that user\'s habits', async ({ page }) => {
    await page.goto('/login');
    await page.evaluate(() => {
      localStorage.setItem('habit-tracker-users', JSON.stringify([{ id: 'u1', email: 'user@example.com', password: 'password123', createdAt: '2023-01-01' }]));
      localStorage.setItem('habit-tracker-habits', JSON.stringify([
        { id: 'h1', userId: 'u1', name: 'My Habit', description: '', frequency: 'daily', createdAt: '2023-01-01', completions: [] },
        { id: 'h2', userId: 'u2', name: 'Other Habit', description: '', frequency: 'daily', createdAt: '2023-01-01', completions: [] }
      ]));
    });
    
    await page.getByTestId('auth-login-email').fill('user@example.com');
    await page.getByTestId('auth-login-password').fill('password123');
    await page.getByTestId('auth-login-submit').click();
    
    await expect(page).toHaveURL(/.*\/dashboard/);
    await expect(page.getByTestId('habit-card-my-habit')).toBeVisible();
    await expect(page.getByTestId('habit-card-other-habit')).not.toBeVisible();
  });

  test('creates a habit from the dashboard', async ({ page }) => {
    await page.goto('/login');
    await page.evaluate(() => {
      localStorage.setItem('habit-tracker-session', JSON.stringify({ userId: 'u1', email: 'test@example.com' }));
    });
    await page.goto('/dashboard');
    
    await page.getByTestId('create-habit-button').click();
    await page.getByTestId('habit-name-input').fill('Playwright Habit');
    await page.getByTestId('habit-save-button').click();
    
    await expect(page.getByTestId('habit-card-playwright-habit')).toBeVisible();
  });

  test('completes a habit for today and updates the streak', async ({ page }) => {
    await page.goto('/login');
    await page.evaluate(() => {
      localStorage.setItem('habit-tracker-session', JSON.stringify({ userId: 'u1', email: 'test@example.com' }));
      localStorage.setItem('habit-tracker-habits', JSON.stringify([
        { id: 'h1', userId: 'u1', name: 'Test Habit', description: '', frequency: 'daily', createdAt: '2023-01-01', completions: [] }
      ]));
    });
    await page.goto('/dashboard');
    
    const streak = page.getByTestId('habit-streak-test-habit');
    await expect(streak).toHaveText(/0/);
    
    await page.getByTestId('habit-complete-test-habit').click();
    
    await expect(streak).toHaveText(/1/);
  });

  test('persists session and habits after page reload', async ({ page }) => {
    await page.goto('/login');
    await page.evaluate(() => {
      localStorage.setItem('habit-tracker-session', JSON.stringify({ userId: 'u1', email: 'test@example.com' }));
      localStorage.setItem('habit-tracker-habits', JSON.stringify([
        { id: 'h1', userId: 'u1', name: 'Persist', description: '', frequency: 'daily', createdAt: '2023-01-01', completions: [] }
      ]));
    });
    await page.goto('/dashboard');
    await expect(page.getByTestId('habit-card-persist')).toBeVisible();
    
    await page.reload();
    
    await expect(page.getByTestId('dashboard-page')).toBeVisible();
    await expect(page.getByTestId('habit-card-persist')).toBeVisible();
  });

  test('logs out and redirects to /login', async ({ page }) => {
    await page.goto('/login');
    await page.evaluate(() => {
      localStorage.setItem('habit-tracker-session', JSON.stringify({ userId: 'u1', email: 'test@example.com' }));
    });
    await page.goto('/dashboard');
    
    await page.getByTestId('auth-logout-button').click();
    
    await expect(page).toHaveURL(/.*\/login/);
    const session = await page.evaluate(() => localStorage.getItem('habit-tracker-session'));
    expect(session).toBeNull();
  });

  test('loads the cached app shell when offline after the app has been loaded once', async ({ context, page }) => {
    await page.goto('/');
    await page.waitForTimeout(2000);
    
    await context.setOffline(true);
    
    await page.reload();
    
    const root = page.locator('body');
    await expect(root).toBeVisible();
  });
});
