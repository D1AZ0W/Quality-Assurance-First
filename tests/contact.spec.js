import { test } from "@playwright/test";
import { LoginPage, loginPage } from "../pageObjects/login.po.js";
import { ContactPage } from "../pageObjects/contact.po.js";
import { access } from "node:fs";
const contactTestData = require("../fixtures/contactFixture.json");
const testData = require("../fixtures/loginFixture.json");

const {
  createEntity,
  authenticateUser,
  getEntity,
  validateEnitity,
  deleteEnitity,
} = require("../utils/helper.spec.js");

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await page.goto("/");
  await login.login(testData.validUser.userName, testData.validUser.password);
  await login.verifyValidLogin();
});

test.describe("Contact testcases", () => {
  test("Contact Add Test", async ({ page }) => {
    const contact = new ContactPage(page);

    await contact.contactAdd(
      "Niyukta",
      "Karmacharya",
      "2004-08-04",
      "niyuktakarmacharya@gmail.com",
      "9841922312",
      "Nayabazar",
      "Kathmandu",
      "Bagmati",
      "44600",
      "Nepal",
    );

    await contact.viewContact();

    await contact.validateContactCreated(
      "Niyukta",
      "Karmacharya",
      "2004-08-04",
      "niyuktakarmacharya@gmail.com",
      "9841922312",
      "Nayabazar",
      "Kathmandu",
      "Bagmati",
      "44600",
      "Nepal",
    );
  });
  test("Contact Edit test", async ({ page, request }) => {
    const Data = {
      firstName: "Bigyan:",
      lastName: "Thapa Tamang",
      birthdate: "2004-10-31",
      email: "bigyanthapa@gmail.com",
      phone: "9841567823",
      street1: "Thaiba",
      city: "Lalitpur",
      stateProvince: "Bagmati",
      postalCode: "44601",
      country: "Nepal",
    };
    const contact = new ContactPage(page);
    let accessToken = await authenticateUser(
      testData.validUser.userName,
      testData.validUser.password,
      { request },
    );
    await createEntity(Data, accessToken, "/contacts", { request });
    page.reload();
    await contact.viewContact();
    await contact.contactEdit(contactTestData.contact.firstName);
    await contact.validateContactCreated(
      contactTestData.contact.firstName,
      contactTestData.contact.lastName,
      contactTestData.contact.birthdate,
      contactTestData.contact.email,
      contactTestData.contact.street1,
      contactTestData.contact.city,
      contactTestData.contact.stateProvince,
      contactTestData.contact.postalCode,
      contactTestData.contact.country,
    );
  });
  test.only("Contact Delete test", async ({ page, request }) => {
    const Data = {
      firstName: "Bigyan",
      lastName: "Thapa Tamang",
      birthdate: "2004-10-31",
      email: "bigyanthapa@gmail.com",
      phone: "9841567823",
      street1: "Thaiba",
      city: "Lalitpur",
      stateProvince: "Bagmati",
      postalCode: "44601",
      country: "Nepal",
    };
    const contact = new ContactPage(page);
    let accessToken = await authenticateUser(
      testData.validUser.userName,
      testData.validUser.password,
      { request },
    );
    //await createEntity(Data, accessToken, "/contacts", { request });
    page.reload();
    await contact.viewContact();
    const id = await getEntity(accessToken, "/contacts", "200", { request });
    await contact.contactDelete();
    await validateEnitity(accessToken, `/contacts/${id}`, "404", { request });
  });
});
