import { createBdd } from "playwright-bdd";
import { test } from "../fixtures/fixture.js";

const { Before, After } = createBdd(test);

Before(async ({ page }) => {
  // Relative path (no leading "/") so it resolves against baseURL's /parabank/ folder
  await page.goto("index.htm");
});

After(async ({ page }) => {
  console.log("Scenario execution completed");
});
