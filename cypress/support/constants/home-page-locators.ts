export const homePageLocators = {
  getPriceList: () => cy.get('.productinfo h2'),
  getModalAddToCart: (message:string) => cy.get('.modal-body p').contains(message),
};