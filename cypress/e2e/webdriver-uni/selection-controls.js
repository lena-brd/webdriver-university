/// <reference types='cypress' />

describe('Dropdowns, checkboxes, and radio buttons', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('#dropdown-checkboxes-radiobuttons')
      .invoke('removeAttr', 'target')
      .click();
    cy.url().should('include', 'Dropdown-Checkboxes-RadioButtons');
  });

  it('should select all options by value on dropdown menu', () => {
    cy.get('#main-header > h1').should(
      'have.text',
      'Dropdown Menu(s), Checkboxe(s) & Radio Button(s)',
    );
    cy.get('#dropdowm-menu-1').should('have.length.at.least', 1);
    cy.get('#dropdowm-menu-1').select('c#').should('have.value', 'c#');
    cy.get('#dropdowm-menu-2').select('testng').should('have.value', 'testng');
    cy.get('#dropdowm-menu-3')
      .select('javascript')
      .should('have.value', 'javascript');
  });

  it('should select all options by text on dropdown menu', () => {
    cy.get('#dropdowm-menu-1').select('SQL').should('contain.text', 'SQL');
    cy.get('#dropdowm-menu-2').select('Maven').should('contain.text', 'Maven');
    cy.get('#dropdowm-menu-3')
      .select('JQuery')
      .should('contain.text', 'JQuery');
  });

  it('should check all checkboxes from checkboxes card', () => {
    cy.get('#checkboxes > label > input').check().should('be.checked');
  });

  it('should assert the selected and disabled radio buttons from Selected and Disabled card', () => {
    cy.get(':nth-child(5) > .thumbnail > h2').should(
      'have.text',
      'Selected & Disabled',
    );
    cy.get('[value="lettuce"]').should('not.be.checked');
    cy.get('[value="cabbage"]').should('be.disabled');
    cy.get('[value="pumpkin"]').should('be.checked');
  });
});
