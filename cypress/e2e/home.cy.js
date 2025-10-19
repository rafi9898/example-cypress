describe('Smoke test strony głównej', () => {
  it('Sprawdza status 200 i obecność nagłówków', () => {
    cy.request('/').its('status').should('eq', 200);
    cy.visit('/');
    cy.get('h1,h2').should('have.length.greaterThan', 0);
  });
});