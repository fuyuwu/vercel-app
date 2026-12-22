import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('reveals Hero content after the intro coin animation', async ({ page }) => {
    await page.goto('/');

    // The intro overlay covers the page for ~1s before the coin-flip finishes.
    await expect(page.getByRole('heading', { name: 'FuFu Wu' })).toBeVisible({ timeout: 6000 });
    await expect(page.getByText('Where ideas become interfaces.')).toBeVisible();
    await expect(page.getByRole('link', { name: 'fuyuwu041000@gmail.com' })).toBeVisible();
  });

  test('plays the intro only once per session', async ({ page }) => {
    // The intro waits for the avatar, so stalling it keeps the overlay up (until its 3s cap)
    // and the assertions below don't race a 1s animation.
    let release = () => {};
    const stalled = new Promise<void>((resolve) => { release = resolve; });
    await page.route(/avatar\.jpg/, async (route) => {
      await stalled;
      await route.continue();
    });
    const intro = page.getByLabel('Skip intro');

    await page.goto('/', { waitUntil: 'commit' });
    await expect(intro).toBeVisible();
    release();
    await expect(intro).toHaveCount(0, { timeout: 6000 });

    await page.unroute(/avatar\.jpg/);
    await page.route(/avatar\.jpg/, () => {});
    await page.reload({ waitUntil: 'commit' });
    await expect(page.getByRole('heading', { name: 'FuFu Wu' })).toBeAttached();
    // Shorter than the 3s cap, so a replayed intro would still be on screen and fail here.
    await expect(intro).toBeHidden({ timeout: 1000 });
  });

  test('nav links scroll to their sections', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'FuFu Wu' })).toBeVisible({ timeout: 6000 });

    await page.getByRole('link', { name: 'Experience' }).click();
    await expect(page.locator('#experience')).toBeInViewport();

    await page.getByRole('link', { name: 'Skills' }).click();
    await expect(page.locator('#skills')).toBeInViewport();
  });

  test('renders the Portfolio, Experience, and Skills sections', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#portfolio')).toBeAttached();
    await expect(page.getByRole('heading', { name: 'QA Hub' })).toBeAttached();
    await expect(page.locator('#experience')).toBeAttached();
    await expect(page.getByRole('heading', { name: 'Experience' })).toBeAttached();
    await expect(page.locator('#skills')).toBeAttached();
    await expect(page.getByRole('heading', { name: 'Skills' })).toBeAttached();
  });
});
