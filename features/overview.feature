Feature: Overview Features for Validation

  Scenario: Verify Hyperlinks on Overview page
    When Customer logs in successfully
    Then Verify Account Services hyperlinks

  Scenario: Verify Account Details Tags
    When Customer logs in successfully
    Then Verify Account Overview Details
