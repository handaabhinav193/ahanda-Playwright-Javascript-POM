import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixture.js";
import { readFileSync } from "node:fs";

// ES modules have no `require`; read the JSON relative to this file instead
const credentials = JSON.parse(
  readFileSync(new URL("../testData.json", import.meta.url), "utf-8"),
);

const { Given, When, Then } = createBdd(test);

When("Customer logs in successfully", async ({ loginPage }) => {
  //const loginPage = new LoginPage(page);
  //await loginPage.userlogin("automation_tester", "Shopping123#");
  await loginPage.userlogin(credentials.username, credentials.password);
});

Then("Customer logs out", async ({ loginPage }) => {
  //const loginPage = new LoginPage(page);
  await loginPage.userLogsOut();
});

Then("Customer is able to register as new user", async ({ loginPage }) => {
  //const loginPage = new LoginPage(page);
  await loginPage.customerRegistration(
    credentials.fname,
    credentials.lname,
    credentials.address,
    credentials.city,
    credentials.state,
    credentials.zip,
    credentials.phone,
    credentials.ssn,
    credentials.username,
    credentials.password,
    credentials.password,
  );
});
