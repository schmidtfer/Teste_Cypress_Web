/// <reference types = "cypress" />

import { faker } from "@faker-js/faker";
//const telas = ['iphone-6', 'samsung-s10']

describe("Cadastro", () => {
    // telas.forEach((tela) => {
    
        let name, email, password;
   
    beforeEach(() => {  //beforeEach é um hook, é um método, uma função que é chamados  AUTOMATICAMENTE ANTES de acontecer alguma coisa. Garante que um name, email e password novos e únicos sejam gerados antes de cada teste de cadastro ser executado
        name = faker.person.fullName();
        email = faker.internet.email(); //se eu quiser colocar um provaider específco, faço: email({provider:qazando.com.br})
        password = faker.internet.password({ length: 6 });

        cy.acessarCadastro();
    });

    it("Realizar cadastro com sucesso", () => {
        //+ tela, () => {
        // cy.viewport(tela)

        cy.fillName(name);
        cy.fillEmail(email);
        cy.fillSenha(password);
        cy.saveRegister();
        cy.messageSucess(name);

        //deveria criar tb um cenário com o usuário já cadastrado
    });

    it("Cadastro com nome vazio", () => {
        // cy.viewport(tela)

        cy.fillEmail(email);
        cy.fillSenha(password);
        cy.saveRegister();
        cy.messageError().should("be.visible").should("exist");
    });

    it("Cadastro com senha inválida", () => {
        password = faker.internet.password({ length: 3 });
        //cy.viewport(tela)
       
        cy.fillName(name); //forma correta utilizando o page object
        cy.fillEmail(email);
        cy.fillSenha(password);
        //.get('#btnRegister').click()
        cy.saveRegister();
        cy.messageErrorPassword().should("be.visible").should("exist");
    });

    it("Cadastro com e-mail vazio", () => {
        //cy.viewport(tela)

        //dessa forma é sem usar o page object
        cy.get("#user")
            .type(name)
            .get("#password")
            .type(password)
            .get("#btnRegister")
            .click()
            .get("#errorMessageFirstName")
            .should("have.text", "O campo e-mail deve ser prenchido corretamente");
    });

    it("Cadastro com campos vazios", () => {
        // cy.viewport(tela)
        cy.get("#btnRegister")
            .click()
            .get("#errorMessageFirstName")
            .should("have.text", "O campo nome deve ser prenchido")
            .should("be.visible")
            .should("exist");
    });
});
//})
