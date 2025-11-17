/// <reference types = "cypress" />

const dadosLogin = require("../fixtures/login.json");

const telas = ["desktop", "iphone-6", "samsung-s10", "ipad-mini"];

telas.forEach((tela) => {

describe("Login", () => {
    beforeEach(() => {

        if (tela !== "desktop") {
        cy.viewport(tela);
      }
        //garante que cada teste começe na página de login
        cy.acessarLogin();
    });

    it("Realizar login com sucesso", () => {
        cy.preencherEmailLogin(dadosLogin.email);  //Se você passar apenas dadosLogin, estará passando o objeto inteiro, não o valor específico que o campo do formulário espera.
        cy.preencherSenhaLogin(dadosLogin.password);
        cy.salvarLogin();
        cy.validarMensagemSucesso();
    });

    it("Login com senha inválida", () => {
        cy.preencherEmailLogin(dadosLogin.email);
        cy.preencherSenhaLogin("1234");
        cy.salvarLogin();
        cy.validarSenhaInvalida();
    });

    it("Login com e-mail inválido", () => {
        // cy.get('#user').type(email{provider:qazando})

        cy.preencherEmailLogin("fernandaschmidt@qaz.c");
        cy.preencherSenhaLogin(dadosLogin.password);
        cy.salvarLogin();
        cy.validarEmailInvalido();
    });

});
});
