import { log } from "node:console";
import { OverviewLocators } from "../locators/OverviewLocators.js";
import { expect } from "@playwright/test";

export class OverviewPage {
  /** @param {import("@playwright/test").Page} page */
  constructor(page) {
    this.page = page;
  }

  async verifyAccountServicesHyperlinks() {
    await expect(OverviewLocators.openNewAcc(this.page)).toBeVisible();
    await expect(OverviewLocators.accOverview(this.page)).toBeVisible();
    await expect(OverviewLocators.transferFunds(this.page)).toBeVisible();
    await expect(OverviewLocators.billPay(this.page)).toBeVisible();
    await expect(OverviewLocators.findTransactions(this.page)).toBeVisible();
    await expect(OverviewLocators.updateContactInfo(this.page)).toBeVisible();
    await expect(OverviewLocators.requestLoan(this.page)).toBeVisible();
    await expect(OverviewLocators.logout(this.page)).toBeVisible();
  }

  async verifyAccountDetailsTags() {
    await expect(OverviewLocators.accountText(this.page)).toBeVisible();
    await expect(OverviewLocators.accBalance(this.page)).toBeVisible();
    await expect(OverviewLocators.accAvailableAmt(this.page)).toBeVisible();

    const amt = await OverviewLocators.accBalanceAmt(this.page).textContent();
    console.log("Amt: " + amt);

    await expect(amt).not.toBeNull();
  }
}
