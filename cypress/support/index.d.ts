export {}; // Ensure this file is treated as a module

declare global {
    namespace Cypress {
        interface Chainable {
            loginByUi(email: string, password: string): Chainable<void>;
        }
    }
}