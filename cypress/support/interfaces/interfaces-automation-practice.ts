import { ProductsResponse } from "../modals/automation-practice-modals";

export interface AutomationPracticeUtil {
  verifyHomePage(): void;
  verifAddToCart(productPrice: string):void;
  verifyGetAPIProducts(): Cypress.Chainable<Cypress.Response<ProductsResponse>>;
  verifySearchProducts(): Cypress.Chainable<Cypress.Response<string>>;
  verifyClickFlipkartBestSeller():void;
}

export interface DropdownTestUtil{
  verifySelectDropdown(): void;
}
