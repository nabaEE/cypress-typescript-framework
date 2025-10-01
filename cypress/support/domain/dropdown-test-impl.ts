import { dropDownPageLocators } from "../constants/dropdown0page-locators";
import { DropdownTestUtil } from "../interfaces/interfaces-automation-practice";

export class DropdownTestImpl implements DropdownTestUtil {
    verifySelectDropdown(): void {
        dropDownPageLocators.clickSelectDropdown().should('be.visible');
        dropDownPageLocators.selectPurple().should('be.visible').click();
    }
    
}