/// <reference types='cypress' />

describe('Annoying Popup & Alerts', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('#popup-alerts').invoke('removeAttr', 'target').click();
    cy.url().should('include', 'Popup-Alerts');
  });

  it('should click on a simple alert box', () => {
    cy.get('.thumbnail > h2').first().should('have.text', 'JavaScript Alert');
    cy.get('#button1').click();
    cy.on('window:alert', (message) => {
      expect(message).to.eql('I am an alert box!');
    });
  });

  it('should click on OK button on the pop-up window', () => {
    cy.get(':nth-child(5) > .thumbnail > h2').should(
      'have.text',
      'JavaScript Confirm Box',
    );
    cy.get('#button4').click();
    cy.on('window:confirm', () => {
      return true;
    });
    cy.get('#confirm-alert-text').should('have.text', 'You pressed OK!');
  });

  it('should click on cancel button on the pop-up window', () => {
    cy.get('#button4').click();
    cy.on('window:confirm', () => {
      return false;
    });
    cy.get('#confirm-alert-text').should('have.text', 'You pressed Cancel!');
  });
});
