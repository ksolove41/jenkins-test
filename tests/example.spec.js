const { test, expect } = require('@playwright/test');

test('네이버 접속 테스트', async ({ page }) => {
  await page.goto('https://www.naver.com');
  await expect(page).toHaveTitle(/NAVER/);
});
