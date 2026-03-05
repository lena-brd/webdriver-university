/// <reference types='cypress' />

describe('Page with different actions from drag and drop to double click', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('#actions').invoke('removeAttr', 'target').click();
    cy.url().should('include', 'Actions');
  });

  it('should drag and drop an item', () => {
    cy.get('#droppable > p > b').should('have.text', 'DROP HERE!');
    cy.get('#draggable').trigger('mousedown', {
      which: 1,
    });
    cy.get('#draggable').trigger('mousemove', {
      which: 1,
      pageX: 350,
      pageY: 300,
    });
    cy.get('#draggable').trigger('mouseleave', {
      which: 1,
      pageX: 350,
      pageY: 300,
    });
    // cy.wait(2000);
    // cy.get('#droppable > p > b').should('have.text', 'Dropped!');
  });
});
