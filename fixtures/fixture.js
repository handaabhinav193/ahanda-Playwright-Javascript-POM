import { test as base } from "playwright-bdd";
import { LoginPage } from "../pages/LoginPage.js";
import { OverviewPage } from "../pages/OverviewPage.js";

/**
 * Page-object fixtures. Each scenario gets fresh instances bound to its `page`.
 * Step definitions receive them by name, e.g. `async ({ loginPage }) => ...`.
 *
 * @type {import("@playwright/test").TestType<
 *   import("@playwright/test").PlaywrightTestArgs &
 *   import("@playwright/test").PlaywrightTestOptions &
 *   { loginPage: LoginPage; overviewPage: OverviewPage },
 *   import("@playwright/test").PlaywrightWorkerArgs &
 *   import("@playwright/test").PlaywrightWorkerOptions
 * >}
 */
export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  overviewPage: async ({ page }, use) => {
    await use(new OverviewPage(page));
  },
});

export { expect } from "@playwright/test";
