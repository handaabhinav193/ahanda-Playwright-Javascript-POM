// Generated from: features\overview.feature
import { test } from "../../fixtures/fixture.js";

test.describe('Overview Features for Validation', () => {

  test('Verify Hyperlinks on Overview page', async ({ When, Then, loginPage, overviewPage }) => { 
    await When('Customer logs in successfully', null, { loginPage }); 
    await Then('Verify Account Services hyperlinks', null, { overviewPage }); 
  });

  test('Verify Account Details Tags', async ({ When, Then, loginPage, overviewPage }) => { 
    await When('Customer logs in successfully', null, { loginPage }); 
    await Then('Verify Account Overview Details', null, { overviewPage }); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));
test.afterEach('AfterEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('after', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\overview.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Action","textWithKeyword":"When Customer logs in successfully","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Outcome","textWithKeyword":"Then Verify Account Services hyperlinks","stepMatchArguments":[]}]},
  {"pwTestLine":11,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When Customer logs in successfully","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then Verify Account Overview Details","stepMatchArguments":[]}]},
]; // bdd-data-end