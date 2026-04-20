import { test, expect } from "@playwright/test";

test("valid login test", async ({ page }) => {
  await page.goto("https://www.roblox.com/Login");
  await page.locator("#login-username").fill("D1AZ0W");
  await page.locator("#login-password").fill("@As0601_0810");
  await page.locator("#login-button").click();
  await expect(page).toHaveTitle("Home - Roblox");
});

test.describe('Invalid ')