import { LoginPageLocators } from "../constants/login-page-locators";

Cypress.Commands.add('loginByUi', (emailId: string, password: string) => {
  LoginPageLocators.getUsernameInput().should('be.visible').type(emailId);
  LoginPageLocators.getPasswordInputBox().should('be.visible').type(password);
  LoginPageLocators.getNewLoginButton().should('be.visible').click();
  // cy.url().should('include',  Cypress.config('baseUrl'));
});