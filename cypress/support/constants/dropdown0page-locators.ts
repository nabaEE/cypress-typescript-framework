export const dropDownPageLocators = {

    clickSelectDropdown:()=> cy.get('.basic-single > .select__control > .select__value-container > .select__input-container'),
    selectPurple: ()=> cy.contains('Orange'),

}