import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const intro =
  "I'm a Machine Learning Engineer specializing in Agentic Workflows and Computer Vision.";

test('has the right title, description and canonical link', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Levi Kuhn | Machine Learning Engineer');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', intro);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://levijkuhn.github.io/',
  );
});

test('shows the name, intro and social links', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: 'Levi Kuhn' })).toBeVisible();
  await expect(page.getByText(intro)).toBeVisible();

  const social = page.getByRole('navigation', { name: 'Social links' });
  await expect(social.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/LeviJKuhn',
  );
  await expect(social.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/levijkuhn',
  );
});

test('loads without console errors or failed requests', async ({ page, request }) => {
  const problems: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => problems.push(`page error: ${error.message}`));
  page.on('requestfailed', (failed) => problems.push(`request failed: ${failed.url()}`));
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`${response.status()}: ${response.url()}`);
  });

  await page.goto('/', { waitUntil: 'networkidle' });
  expect(problems).toEqual([]);

  // Headless browsers don't request the icon themselves.
  const icon = await page.locator('link[rel="icon"]').getAttribute('href');
  expect((await request.get(icon!)).ok()).toBe(true);
});

test('does not scroll sideways at phone width', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');

  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(375);
});

test('every link can be reached with the keyboard', async ({ page }) => {
  await page.goto('/');
  const links = await page.locator('a[href]').all();
  expect(links.length).toBeGreaterThan(0);

  for (const link of links) {
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect(link).not.toHaveCSS('outline-style', 'none');
  }
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`has no accessibility violations in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/');

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
}
