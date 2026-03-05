/// <reference types='cypress' />

describe('Contact Us Form', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('#contact-us').invoke('removeAttr', 'target').click();
  });

  it('should successfully submit the contact us form', () => {
    cy.fillContactForm({
      firstName: 'John',
      lastName: 'Doe',
      email: 'johndoe@test.com',
      comment: 'When will be a new Playwright course available?',
    });
    cy.get('[type="submit"]').click();
    cy.get('#contact_reply').contains('Thank You for your Message!');
  });

  it('verify that can reset all typed info on contact form', () => {
    cy.fillContactForm({
      firstName: 'John',
      lastName: 'Doe',
      email: 'johndoe@test.com',
      comment: 'When will be a new Playwright course available?',
    });
    cy.get('[type="reset"]').click();
    cy.get('[placeholder="First Name"]').should('be.empty');
    cy.get('[placeholder="Last Name"]').should('be.empty');
    cy.get('[placeholder="Email Address"]').should('be.empty');
    cy.get('[placeholder="Comments"]').should('be.empty');
  });

  it('should display an error if the first name is not provided', () => {
    cy.fillContactForm({
      lastName: 'Doe',
      email: 'johndoe@test.com',
      comment: 'When will be a new Playwright course available?',
    });
    cy.get('[type="submit"]').click();
    cy.contains('Error: all fields are required').should('be.visible');
  });

  it('should display an error if the last name is not provided', () => {
    cy.fillContactForm({
      firstName: 'John',
      email: 'johndoe@test.com',
      comment: 'When will be a new Playwright course available?',
    });
    cy.get('[type="submit"]').click();
    cy.contains('Error: all fields are required').should('be.visible');
  });

  it('should display an error if the comment is not provided', () => {
    cy.fillContactForm({
      firstName: 'John',
      lastName: 'Doe',
      email: 'johndoe@test.com',
    });
    cy.get('[type="submit"]').click();
    cy.contains('Error: all fields are required').should('be.visible');
  });

  it('should display an error if the email is not provided', () => {
    cy.fillContactForm({
      firstName: 'John',
      lastName: 'Doe',
      comment: 'When will be a new Playwright course available?',
    });
    cy.get('[type="submit"]').click();
    cy.contains('Error: Invalid email address').should('be.visible');
  });

  it('should display an error if the email is invalid', () => {
    cy.fillContactForm({
      firstName: 'John',
      lastName: 'Doe',
      email: 'johndo',
      comment: 'When will be a new Playwright course available?',
    });
    cy.get('[type="submit"]').click();
    cy.contains('Error: Invalid email address').should('be.visible');
  });
});
