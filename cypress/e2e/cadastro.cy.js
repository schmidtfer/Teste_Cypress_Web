/// <reference types = "cypress" />

import { faker } from "@faker-js/faker";

const telas = ["desktop", "iphone-6", "samsung-s10", "ipad-mini"];

telas.forEach((tela) => {
  
  describe(`Cadastro - ${tela}`, () => {
    let name, email, password;

    beforeEach(() => {
      // Define viewport
      if (tela !== "desktop") {
        cy.viewport(tela);
      }

      // Gera dados
      name = faker.person.fullName();
      email = faker.internet.email();
      password = faker.internet.password({ length: 6 });

      // Acessa a pagina
      cy.acessarCadastro();
    });

    it("Realizar cadastro com sucesso", () => {
      cy.fillName(name);
      cy.fillEmail(email);
      cy.fillSenha(password);
      cy.saveRegister();
      cy.messageSucess(name);
    });

    it("Cadastro com nome vazio", () => {
      cy.fillEmail(email);
      cy.fillSenha(password);
      cy.saveRegister();
      cy.messageError().should("be.visible");
    });

    it("Cadastro com senha inválida", () => {
      password = faker.internet.password({ length: 3 });

      cy.fillName(name);
      cy.fillEmail(email);
      cy.fillSenha(password);
      cy.saveRegister();
      cy.messageErrorPassword().should("be.visible");
    });

    it("Cadastro com e-mail vazio", () => {
      cy.fillName(name);
      cy.fillSenha(password);
      cy.saveRegister();
      cy.messageErrorEmail().should("be.visible");
    });

    it("Cadastro com campos vazios", () => {
      cy.saveRegister();
      cy.messageError().should("be.visible");
    });
  });
});
