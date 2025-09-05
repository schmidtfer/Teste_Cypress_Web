Cypress.Commands.add("acessarHome", () => {
  cy.visit("/") // aqui colocco o resto da url que será testada
      .get(".fa-user")
        .click();
});


