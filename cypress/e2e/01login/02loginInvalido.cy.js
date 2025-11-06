import { msgErro, telaLogin } from '../../support/elements';
describe('Funcionalidade: Login', () => {
  // ✅ Cenário de sucesso
  it('Não deve realizar login com sucesso', () => {
    cy.loginInValido();
    cy.get(telaLogin.msgErro)
      .should('be.visible')
      .and('contain.text', 'Endereço de e-mail desconhecido. Verifique novamente ou tente seu nome de usuário.');

  })
})