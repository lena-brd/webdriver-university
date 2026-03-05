/// <reference types='cypress' />

describe('To-Do List', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('#to-do-list').invoke('removeAttr', 'target').click();
  });

  it('should add an item to the list', () => {
    cy.get('#container > h1').should('have.text', 'TO-DO LIST ');

    cy.get('#plus-icon').click();
    cy.get('[placeholder="Add new todo"]').type('Make a studying plan{enter}');
    cy.get('#container').contains('Make a studying plan');
  });

  it('should remove an item from the list', () => {
    cy.get('#container > h1').should('have.text', 'TO-DO LIST ');

    cy.get('#container > ul > li').should('have.length', 3);
    cy.get('#container > ul > li').first().as('firstItem').trigger('mouseover');
    cy.get('@firstItem').trigger('mouseover');
    cy.get('@firstItem').find('.fa-trash').click();

    cy.get('#container > ul > li').should('have.length', 2);
  });
});
