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

Cypress.Commands.add('loginValido', () => {
    const username = Cypress.env('validUser')
    const password = Cypress.env('validPassword')

    cy.visit(Cypress.env("URLS").loginUrl)
    cy.get('#username').type(username)
    cy.get('#password').type(password)
    cy.get('.woocommerce-form > .button').click()
});

Cypress.Commands.add('loginInValido', () => {
    const username = Cypress.env('invalidUser')
    const password = Cypress.env('invalidPassword')

    cy.visit(Cypress.env("URLS").loginUrl)
    cy.get('#username').type(username)
    cy.get('#password').type(password)
    cy.get('.woocommerce-form > .button').click()
});

Cypress.Commands.add('sessionLogin', () => {
    Cypress.on('uncaught:exception', () => false);

    cy.session('ebacUserSession', () => {
        cy.loginValido();
        cy.contains('Minha conta', { timeout: 10000 }).should('be.visible');
    });
});

Cypress.Commands.add('validarExistenciaTabelaCheckout', () => {
  cy.log('🧾 Validando existência da tabela de resumo do pedido...');
  cy.get('table.shop_table.woocommerce-checkout-review-order-table')
    .should('exist')
    .and('be.visible');
  cy.log('✅ Tabela de resumo encontrada com sucesso.');
});





