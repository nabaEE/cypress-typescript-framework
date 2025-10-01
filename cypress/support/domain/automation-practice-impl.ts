import { apiEndPoints } from "../constants/api-endpoints";
import { AutomationPracticeUtil } from "../interfaces/interfaces-automation-practice";
import { injectable } from "inversify";
import { getAPIResponse } from "../utilities/common-methods";
import { ProductsResponse } from "../modals/automation-practice-modals";
import { homePageLocators } from "../constants/home-page-locators";
import cypressConfig from "../../../cypress.config";
import { flipkartLocators } from "../constants/flipkart-locators";

@injectable()
export class AutomationPracticeImpl implements AutomationPracticeUtil {
  verifAddToCart(productPrice: string): void {
      homePageLocators.getPriceList().each(($el) => {
    const price = $el.text();
    cy.log(`${price}`);
    if(price === productPrice) {
      cy.wrap($el).parents('.productinfo').find('.add-to-cart').click({force: true});
      cy.log(`Product with price ${price} added to cart`);
      homePageLocators.getModalAddToCart('Your product has been added to cart.').should('be.visible').should('contain', 'Your product has been added to cart.');
    }
  })
      cy.visit("/view_cart");
      cy.get('tbody > tr > td').should('have.length',6);
      cy.log('product length is ' + Cypress.$('tbody > tr > td').length);
      cy.get('tbody > tr > td').eq(2).should('contain', productPrice);
      cy.log('product price is ' + productPrice);
      cy.get('tbody > tr > td').eq(3).should('contain', '1');
      cy.log('product quantity is 2');
      cy.get('.cart_quantity_delete > .fa').click();
      cy.log('product removed from cart');
      cy.get('#empty_cart .text-center > a').click();
      cy.log('continue shopping button clicked');
      cy.url().should('include', Cypress.config().baseUrl);
      cy.log('URL verified');
  }
  
  verifySearchProducts(): Cypress.Chainable<Cypress.Response<string>> {
    let postRequest: Partial<Cypress.RequestOptions> = {};
    (postRequest.method = "POST"),
      (postRequest.url = `${Cypress.config().baseUrl}${apiEndPoints.searchProducts}`);
    postRequest.headers = {
      "content-type": "application/json",
    };
    return getAPIResponse<string>(postRequest);
  }
  verifyGetAPIProducts(): Cypress.Chainable<
    Cypress.Response<ProductsResponse>
  > {
    let getRequest: Partial<Cypress.RequestOptions> = {};
    getRequest.method = "GET";
    getRequest.url = `${Cypress.config().baseUrl}${apiEndPoints.getProducts}`;
    return getAPIResponse<ProductsResponse>(getRequest);
  }
  verifyHomePage(): void {
    cy.title().should("include", "Automation");
  }


    verifyClickFlipkartBestSeller():void {
     flipkartLocators.getBestSeller().should('be.visible').click();
  }
}
