import { produto, finalizarPedido } from '../../support/elements';

describe('Comprar produto', () => {
    it('Deve acessar e realizar a compra do produto Argus All-Weather Tank', () => {
        cy.loginValido();
        cy.visit(Cypress.env("URLS").produtoUrl);
        cy.get(produto.nomeProduto)
            .should('be.visible')
            .and('have.text', 'Argus All-Weather Tank');
        cy.get(produto.tamanho).click();
        cy.get(produto.cor).click();
        cy.get(produto.comprar).click();
        cy.get(finalizarPedido.carrinho).first().click({ force: true });
        cy.get(finalizarPedido.concluirCompra).first().click({ force: true });
        cy.get(finalizarPedido.checkout)
            .should('be.visible')
            .and('have.text', 'Checkout');
        cy.validarExistenciaTabelaCheckout();
        cy.get(finalizarPedido.termosECondicoes)
            .should('exist')
            .and('not.be.checked')
            .check({ force: true })
            .should('be.checked');
        cy.get(finalizarPedido.finalizarCompra)
            .should('be.visible')
            .and('have.value', 'Finalizar compra')
            .click({ force: true });
        cy.get(finalizarPedido.pedidoRecebido)
            .should('be.visible')
            .and('contain.text', 'Pedido recebido');
        cy.get(finalizarPedido.detalhesDoPedido)
            .should('be.visible')
            .and('have.text', 'Detalhes do pedido');
        cy.get(finalizarPedido.enderecoDeFaturamento)
            .should('be.visible')
            .and('have.text', 'Endereço de faturamento');

    });
});