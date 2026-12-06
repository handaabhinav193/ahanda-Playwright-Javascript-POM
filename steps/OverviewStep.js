import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixture.js";

const { Given, When, Then } = createBdd(test);

Then("Verify Account Services hyperlinks", async ({ overviewPage }) => {
  //const overviewPage = new OverviewPage(page);
  await overviewPage.verifyAccountServicesHyperlinks();
});

Then("Verify Account Overview Details", async ({ overviewPage }) => {
  //const overviewPage = new OverviewPage(page);
  await overviewPage.verifyAccountDetailsTags();
});
