/** @typedef {import("@playwright/test").Page} Page */

/**
 * Each locator takes the Playwright page and returns a Locator,
 * so editor suggestions show Locator methods (click, fill, textContent, ...).
 */
export const LoginLocators = {
  /** @param {Page} page */
  username: (page) => page.locator("//input[@name='username']"),
  /** @param {Page} page */
  password: (page) => page.locator("input[name='password']"),
  /** @param {Page} page */
  loginButton: (page) => page.locator("//input[@value='Log In']"),
  /** @param {Page} page */
  register: (page) => page.locator("//a[normalize-space()='Register']"),
  /** @param {Page} page */
  custFName: (page) => page.locator("//input[@id='customer.firstName']"),
  /** @param {Page} page */
  custLName: (page) => page.locator("//input[@id='customer.lastName']"),
  /** @param {Page} page */
  custAddress: (page) =>
    page.locator("//input[@id='customer.address.street']"),
  /** @param {Page} page */
  custCity: (page) => page.locator("//input[@id='customer.address.city']"),
  /** @param {Page} page */
  customerState: (page) =>
    page.locator("//input[@id='customer.address.state']"),
  /** @param {Page} page */
  custZip: (page) => page.locator("//input[@id='customer.address.zipCode']"),
  /** @param {Page} page */
  custPhone: (page) => page.locator("//input[@id='customer.phoneNumber']"),
  /** @param {Page} page */
  custSSN: (page) => page.locator("//input[@id='customer.ssn']"),
  /** @param {Page} page */
  custUsername: (page) => page.locator("//input[@id='customer.username']"),
  /** @param {Page} page */
  custPassword: (page) => page.locator("//input[@id='customer.password']"),
  /** @param {Page} page */
  custConfirm: (page) => page.locator("//input[@id='repeatedPassword']"),
  /** @param {Page} page */
  registerConfBtn: (page) => page.locator("//input[@value='Register']"),
};
