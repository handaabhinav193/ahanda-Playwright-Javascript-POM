/** @typedef {import("@playwright/test").Page} Page */

/**
 * Each locator takes the Playwright page and returns a Locator,
 * so editor suggestions show Locator methods (click, fill, textContent, ...).
 */
export const OverviewLocators = {
  /** @param {Page} page */
  accOverviewText: (page) =>
    page.locator("//h1[normalize-space()='Accounts Overview']"),
  /** @param {Page} page */
  accServicesText: (page) =>
    page.locator("//h2[normalize-space()='Account Services']"),
  /** @param {Page} page */
  openNewAcc: (page) =>
    page.locator("//a[normalize-space()='Open New Account']"),
  /** @param {Page} page */
  accOverview: (page) =>
    page.locator("//a[normalize-space()='Accounts Overview']"),
  /** @param {Page} page */
  transferFunds: (page) =>
    page.locator("//a[normalize-space()='Transfer Funds']"),
  /** @param {Page} page */
  billPay: (page) => page.locator("//a[normalize-space()='Bill Pay']"),
  /** @param {Page} page */
  findTransactions: (page) => page.locator("//a[normalize-space()='Bill Pay']"),
  /** @param {Page} page */
  updateContactInfo: (page) =>
    page.locator("//a[normalize-space()='Update Contact Info']"),
  /** @param {Page} page */
  requestLoan: (page) => page.locator("//a[normalize-space()='Request Loan']"),
  /** @param {Page} page */
  accountText: (page) => page.locator("//th[normalize-space()='Account']"),
  /** @param {Page} page */
  accBalance: (page) => page.locator("//th[normalize-space()='Balance*']"),
  /** @param {Page} page */
  accAvailableAmt: (page) =>
    page.locator("//th[normalize-space()='Available Amount']"),
  /** @param {Page} page */
  accBalanceAmt: (page) => page.locator("//tbody/tr[1]/td[3]"),
  /** @param {Page} page */
  logout: (page) => page.locator("//a[normalize-space()='Log Out']"),
};
