import { test, expect } from '@playwright/test';

test.describe('Navigation and Sorting', () => {
    
  test('should navigate to all main header links successfully', async ({ page }) => {
    const mainLinks = [
      { name: "What's New", url: '/what-is-new.html', title: "What's New" },
      { name: ' Women', url: '/women.html', title: 'Women' },
      { name: ' Men', url: '/men.html', title: 'Men' },
      { name: ' Gear', url: '/gear.html', title: 'Gear' },
      { name: ' Training', url: '/training.html', title: 'Training' },
      { name: 'Sale', url: '/sale.html', title: 'Sale' },
    ];

    for (const link of mainLinks) {
      await page.goto('/');
      await page.getByRole('navigation').waitFor();
      await page.getByRole('menuitem', { name: link.name, exact: true }).click();
      await expect(page).toHaveURL(link.url);
      await expect(page).toHaveTitle(new RegExp(link.title));
    }
  });

});