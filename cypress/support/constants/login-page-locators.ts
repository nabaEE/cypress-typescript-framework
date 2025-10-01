export const LoginPageLocators = {
  getEmailInput: () => cy.get('input[data-qa="login-email"]'),
  getPasswordInput: () => cy.get('input[data-qa="login-password"]'),
  getLoginButton: () => cy.get('button[data-qa="login-button"]'),
  getInvalidCredentialsError: () => cy.contains('please include an \'@\' in the email address'), // Adjust the selector based on your application's error message element
  getUsernameInput: () => cy.get('input[id="signInName"]'),
  getPasswordInputBox: ()=> cy.get('input[id="password"]'),
  getNewLoginButton: ()=> cy.get('button[id="next"]')

};
