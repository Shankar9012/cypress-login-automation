import LoginPage from "../pages/login-page";
import users from "../fixtures/users.json";

describe("Login Functionality", () => {

beforeEach(() => {
    cy.visit('/');
  });

  it("Login with valid credentials", () => {
    LoginPage.fillEmail(Cypress.env("USERNAME"));
    LoginPage.fillPassword(Cypress.env("PASSWORD")) ;
    LoginPage.submit();
    LoginPage.assertLoginSuccess();
    cy.screenshot("login-success");
  });

 it("Login with Invalid credentials", () => {
    LoginPage.fillEmail(users.WrongUsername);
    LoginPage.fillPassword(users.WrongPassword);
    LoginPage.submit();
    LoginPage.assertLoginFailure();
    cy.screenshot("login-failure");
  });




})