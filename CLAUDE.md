# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

BDD UI test suite for the ParaBank demo site (`baseURL` is `https://parabank.parasoft.com/parabank/`), built on Playwright Test + [playwright-bdd](https://github.com/vitalets/playwright-bdd). Plain JavaScript, ES modules (`"type": "module"`, so local imports need the `.js` extension). `npm test` runs `bddgen && playwright test`; otherwise use `npx` directly.

## Commands

```sh
npm ci && npx playwright install --with-deps   # setup

npx bddgen && npx playwright test              # generate specs from .feature files, then run
npx bddgen && npx playwright test --grep @smoke             # run by Gherkin tag
npx bddgen && npx playwright test --grep "Verify successful login"   # run a single scenario by name
npx playwright show-report                     # open HTML report
npm run allure:generate && npm run allure:open # Allure report from allure-results/ (CLI is the allure-commandline devDependency, needs Java)
```

`npx bddgen` must run after any change to `.feature` files or step definitions — Playwright only executes the generated files in `.features-gen/`. Never edit `.features-gen/` by hand. Note the CI workflow (`.github/workflows/playwright.yml`) runs `npx playwright test` without `bddgen`, so it relies on whatever is already generated.

Config defaults: `headless: false`, `video: "on"`, Chromium only, HTML + `allure-playwright` reporters.

## Architecture

Layered flow: **feature → step → page object → locators**.

- `features/*.feature` — Gherkin scenarios; tags like `@smoke` / `@regression` become Playwright test tags.
- `fixtures/fixture.js` — extends `playwright-bdd`'s `test` with page-object fixtures (`loginPage`, `overviewPage`). Add a fixture here for each new page object. The file must stay in the `steps` globs so bddgen can find the custom `test`.
- `steps/*.js` — step definitions via `createBdd(test)`, where `test` comes from `fixtures/fixture.js`. Each step takes a page-object fixture (e.g. `async ({ loginPage }) => ...`) and calls one method. Hooks use the same `createBdd(test)`.
- `hooks/Hooks.js` — `Before` navigates to `index.htm` for every scenario (relative to `baseURL` `.../parabank/`; a leading `/` would resolve to the site root instead), so page objects assume they start on the landing page. Hooks are registered by being included in the `steps` glob in `playwright.config.js`.
- `pages/*.js` — page object classes (`constructor(page)`), holding the actions and `expect` assertions.
- `locators/*.js` — exported objects where every entry is a function `(page) => page.locator("...")` (mostly XPath) annotated with `/** @param {Page} page */` so editors infer `Locator` and offer its methods. Page objects use them as `await LoginLocators.username(this.page).fill(...)` / `expect(OverviewLocators.logout(this.page))`. Add new selectors here in the same form rather than inlining them in page objects.

Step text is matched globally across all step files, so the same step (e.g. `User logs in successfully`) is reused across features.

`tests/example.spec.js` is the Playwright scaffold sample; it is not run because `testDir` points to the bddgen output.

## Gotchas

- Test data (username `automation_tester`, password, customer details) is hard-coded in `steps/LoginStep.js` and `pages/LoginPage.js`. Login scenarios depend on that user existing on ParaBank, whose public demo database is periodically reset — run the registration scenario first if login fails. Registering an already-existing username will fail.
- `.vscode/settings.json` configures the Cucumber extension's `glue` paths; keep it in sync with the `steps` globs in `playwright.config.js` if folders are added.
