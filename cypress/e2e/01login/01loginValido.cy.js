import { home } from '../../support/elements';

describe('Funcionalidade: Login', () => {
  // ✅ Cenário de sucesso
  it('Deve realizar login com sucesso', () => {
    cy.loginValido();
    cy.get(home.minhaConta)
      .should('be.visible')
      .and('have.text', 'Minha conta');

  })
})