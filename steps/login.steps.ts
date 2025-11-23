import { Given, When, Then } from "@cucumber/cucumber";
import { chromium, Browser, Page } from "playwright";
import { LoginPage } from "../pages/LoginPage";
import assert from "assert";

let browser: Browser;
let page: Page;
let loginPage: LoginPage;

Given("the user is on the login page", async function () {
  browser = await chromium.launch();
  page = await browser.newPage();
  loginPage = new LoginPage(page);
  await loginPage.goto();
});

When("the user enters valid credentials", async function () {
  await loginPage.login("testuser", "password123");
});

Then("the user should see the dashboard", async function () {
  const loggedIn = await loginPage.isLoggedIn();
  assert.strictEqual(loggedIn, true);
  await browser.close();
});
