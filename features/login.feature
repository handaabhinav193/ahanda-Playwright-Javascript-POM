Feature: Login Functionality

  @smoke @regression
  Scenario: Verify successful login
    When Customer logs in successfully
    Then Customer logs out

  @smoke @regression
  Scenario: Customer registration
    Then Customer is able to register as new user
