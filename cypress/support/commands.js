// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add(
  'fillContactForm',
  ({ firstName, lastName, email, comment }) => {
    if (firstName) {
      cy.get('[placeholder="First Name"]').type(firstName);
    }
    if (lastName) {
      cy.get('[placeholder="Last Name"]').type(lastName);
    }
    if (email) {
      cy.get('[placeholder="Email Address"]').type(email);
    }
    if (comment) {
      cy.get('[placeholder="Comments"]').type(comment);
    }
  },
);
