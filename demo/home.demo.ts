import { expect, test, type Page } from '@playwright/test';

/** Shows a caption on the page, leaves time to read it, and saves a screenshot. */
async function showStep(page: Page, number: number, name: string, caption: string) {
  await page.evaluate((text) => {
    let box = document.getElementById('demo-caption');
    if (!box) {
      box = document.createElement('div');
      box.id = 'demo-caption';
      box.style.cssText =
        'position:fixed;inset:auto 0 0;padding:0.75rem 1rem;background:#000;color:#fff;' +
        'font:600 1.125rem/1.4 system-ui,sans-serif;text-align:center;pointer-events:none;z-index:9999';
      document.body.append(box);
    }
    box.textContent = text;
  }, `${number}. ${caption}`);

  await page.waitForTimeout(2000);
  await page.screenshot({ path: test.info().outputPath(`${number}-${name}.png`) });
}

test('home page', async ({ page }) => {
  const heading = page.getByRole('heading', { level: 1, name: 'Levi Kuhn' });
  const github = page.getByRole('link', { name: 'GitHub' });
  const linkedIn = page.getByRole('link', { name: 'LinkedIn' });

  await test.step('desktop', async () => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    await expect(heading).toBeVisible();
    await showStep(page, 1, 'desktop', 'Desktop: name, intro and social links');
  });

  await test.step('phone width', async () => {
    await page.setViewportSize({ width: 375, height: 720 });
    await expect(linkedIn).toBeInViewport({ ratio: 1 });
    await showStep(page, 2, 'phone', 'Phone width: everything fits');
  });

  await test.step('dark mode', async () => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(17, 17, 19)');
    await showStep(page, 3, 'dark', 'Dark mode: follows the system setting');
  });

  await test.step('keyboard', async () => {
    await page.keyboard.press('Tab');
    await expect(github).toBeFocused();
    await showStep(page, 4, 'keyboard-github', 'Keyboard: Tab moves to GitHub');
    await page.keyboard.press('Tab');
    await expect(linkedIn).toBeFocused();
    await showStep(page, 5, 'keyboard-linkedin', 'Keyboard: Tab again moves to LinkedIn');
  });
});
