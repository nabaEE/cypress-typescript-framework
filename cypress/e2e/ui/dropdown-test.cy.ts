import { container } from "../../support/container/automation-practice.inversify.config";
import { automationSymbol } from "../../support/container/automation-practice.symbol";
import { AutomationPracticeUtil, DropdownTestUtil } from "../../support/interfaces/interfaces-automation-practice";

describe('verify select dropdown', ()=> {
  let dropdownTestUtil: DropdownTestUtil;
    before('', ()=> {
      dropdownTestUtil= container.get<DropdownTestUtil>(automationSymbol.DropdownTestUtil);
    })

    it('verify select dropdown', ()=> {
        cy.visit('https://react-select.com/home');
        dropdownTestUtil.verifySelectDropdown();
    })
})