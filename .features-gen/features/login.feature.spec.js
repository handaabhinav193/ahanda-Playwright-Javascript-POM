// Generated from: features\login.feature
import { test } from "../../fixtures/fixture.js";

test.describe('Login Functionality', () => {

  test('Verify successful login', { tag: ['@smoke', '@regression'] }, async ({ When, Then, loginPage }) => { 
    await When('Customer logs in successfully', null, { loginPage }); 
    await Then('Customer logs out', null, { loginPage }); 
  });

  test('Customer registration', { tag: ['@smoke', '@regression'] }, async ({ Then, loginPage }) => { 
    await Then('Customer is able to register as new user', null, { loginPage }); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));
test.afterEach('AfterEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('after', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@smoke","@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When Customer logs in successfully","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then Customer logs out","stepMatchArguments":[]}]},
  {"pwTestLine":11,"pickleLine":9,"tags":["@smoke","@regression"],"steps":[{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then Customer is able to register as new user","stepMatchArguments":[]}]},
]; // bdd-data-end