import { log } from "node:console";
import { LoginLocators } from "../locators/LoginLocators.js";
import { OverviewLocators } from "../locators/OverviewLocators.js";
import { expect } from "@playwright/test";
export class LoginPage {
  /** @param {import("@playwright/test").Page} page */
  constructor(page) {
    this.page = page;
  }

  async customerRegistration(
    fname,
    lname,
    address,
    city,
    state,
    zip,
    mobile,
    ssn,
    username,
    pass,
  ) {
    await LoginLocators.register(this.page).click();
    await expect(LoginLocators.custConfirm(this.page)).toBeVisible();
    await LoginLocators.custFName(this.page).fill(fname);
    await LoginLocators.custLName(this.page).fill(lname);
    await LoginLocators.custAddress(this.page).fill(address);
    await LoginLocators.custCity(this.page).fill(city);
    await LoginLocators.customerState(this.page).fill(state);
    await LoginLocators.custZip(this.page).fill(zip);
    await LoginLocators.custPhone(this.page).fill(mobile);
    await LoginLocators.custSSN(this.page).fill(ssn);
    await LoginLocators.custUsername(this.page).fill(username);
    await LoginLocators.custPassword(this.page).fill(pass);
    await LoginLocators.custConfirm(this.page).fill(pass);
    await LoginLocators.registerConfBtn(this.page).click();
  }

  async userlogin(username, password) {
    await LoginLocators.username(this.page).fill(username);
    await LoginLocators.password(this.page).fill(password);
    await LoginLocators.loginButton(this.page).click();
    await this.page.waitForTimeout(3000);
    await expect(OverviewLocators.accOverviewText(this.page)).toBeVisible();
  }

  async userLogsOut() {
    await OverviewLocators.logout(this.page).click();
  }
}
