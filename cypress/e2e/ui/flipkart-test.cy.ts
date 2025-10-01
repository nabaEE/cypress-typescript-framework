import { container } from "../../support/container/automation-practice.inversify.config";
import { automationSymbol } from "../../support/container/automation-practice.symbol";
import { AutomationPracticeUtil } from "../../support/interfaces/interfaces-automation-practice";

describe('verify click on best seller', ()=> {
     let automationPracticeUtil: AutomationPracticeUtil;
      const userEmail="nabaghana877@gmail.com";
      const password="automation";
    
      before("", () => {
        automationPracticeUtil = container.get<AutomationPracticeUtil>(
          automationSymbol.automationPracticeUtil,
        );
      });


      it('verify flipkart best seller option', ()=> {

        cy.visit('https://www.flipkart.com/')
        automationPracticeUtil.verifyClickFlipkartBestSeller();
        cy.title().should('eq', ('daa'));
      })
})

