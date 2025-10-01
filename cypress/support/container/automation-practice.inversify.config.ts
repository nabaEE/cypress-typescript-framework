import { Container } from "inversify";
import { AutomationPracticeUtil, DropdownTestUtil } from "../interfaces/interfaces-automation-practice";
import { AutomationPracticeImpl } from "../domain/automation-practice-impl";
import { automationSymbol } from "./automation-practice.symbol";
import { DropdownTestImpl } from "../domain/dropdown-test-impl";

export const container = new Container();

container
  .bind<AutomationPracticeUtil>(automationSymbol.automationPracticeUtil)
  .to(AutomationPracticeImpl);
  container.bind<DropdownTestUtil>(automationSymbol.DropdownTestUtil)
  .to(DropdownTestImpl);
