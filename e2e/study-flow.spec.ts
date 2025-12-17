import { test, expect } from '@playwright/test';

test('should allow a user to complete a study session', async ({ page }) => {
  // 1. Navigate to the home page
  await page.goto('/');

  // 2. Click the "Study Mode" button
  await page.getByRole('button', { name: 'Study Mode' }).click();

  // 3. Verify the category selection page is displayed
  await expect(page.getByRole('heading', { name: 'Select a Category to Study' })).toBeVisible();

  // 4. Click on the "Animals" category
  await page.getByRole('button', { name: 'Animals' }).click();

  // 5. Verify the study page for "Animals" is displayed
  await expect(page.getByRole('heading', { name: 'Studying: animals' })).toBeVisible();

  // --- Card 1: con mèo ---
  await expect(page.getByText('con mèo')).toBeVisible();
  await page.getByText('con mèo').click();
  await expect(page.getByText('the cat')).toBeVisible();
  await page.getByRole('button', { name: '✅ Right' }).click();

  // --- Card 2: con chó ---
  await expect(page.getByText('con chó')).toBeVisible();
  await page.getByText('con chó').click();
  await expect(page.getByText('the dog')).toBeVisible();
  await page.getByRole('button', { name: '❌ Wrong' }).click();

  // --- Card 3: con chim ---
  await expect(page.getByText('con chim')).toBeVisible();
  await page.getByText('con chim').click();
  await expect(page.getByText('the bird')).toBeVisible();
  await page.getByRole('button', { name: '✅ Right' }).click();

  // 7. Verify the completion screen and stats
  await expect(page.getByRole('heading', { name: 'Study Session Complete!' })).toBeVisible();
  await expect(page.getByText('You got 2 out of 3 correct.')).toBeVisible();
});
