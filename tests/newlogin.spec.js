import { test } from "@playwright/test";
import { LoginPage } from "../pageObjects/login.po";
//import { validUser } from "../fixtures/loginFixture.json"; //likely mildaina hola
const testData = require("../fixtures/loginFixture.json");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test.describe("Valid login test", () => {
  test("Login using valid username and password", async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(testData.validUser.userName, testData.validUser.password);
    await login.verifyValidLogin();
  });
});

test.describe("Invalid login test", () => {
  test("Login using invalid username and password", async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(
      testData.invalidUser.userName,
      testData.invalidUser.password,
    );
    await login.verifyInvalidLogin();
  });

  test("Login using valid username and invalid password", async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(
      testData.validUser.userName,
      testData.invalidUser.password,
    );
    await login.verifyInvalidLogin();
  });

  test("Login using no username and no password", async ({ page }) => {
    const login = new LoginPage(page);
    await login.login("", "");
    await login.verifyInvalidLogin();
  });
});

test.afterEach(async ({ page }) => {
  await page.close();
});
