export {};

declare global {
  namespace Cypress {
    interface Chainable {
      login(email: string, password: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add("login", (email: string, password: string) => {
  cy.get("[data-cy=email-input]").clear().type(email);
  cy.get("[data-cy=password-input]").clear().type(password);
  cy.get("[data-cy=login-button]").click();
});
