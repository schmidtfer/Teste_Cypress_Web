
//se por acaso esse elemento  precisar ser alterado em algum momento,
// eu vou direto na const e altero e em todos get, ele muda automaticamente. não fica chumbado em código

const elements = {             //crio um objeto
  buttons: {
    register: "#btnRegister",
  },
  fields: {
    name: "#user",
    email: "#email",
    password: "#password",
  },
  message: {
    error: "#errorMessageFirstName",
    errorEmail: "#errorMessageFirstName",
    errorPassword: ".errorLabel",
    messageSucess:"#swal2-title",
    submessage:"#swal2-html-container",
  }
};

Cypress.Commands.add("acessarCadastro", () => {
  cy.visit("/register");
});

Cypress.Commands.add("fillName", (name) => {
  cy.get(elements.fields.name).type(name);
});


Cypress.Commands.add("fillEmail", (email) => {
  //se eu deixar preencherEmail ele vai pegar o commands do login, não pode ser IGUAL
  cy.get(elements.fields.email).type(email);
});

Cypress.Commands.add("fillSenha", (password) => {
  cy.get(elements.fields.password).type(password);
});

Cypress.Commands.add("saveRegister", () => {
  cy.get(elements.buttons.register).click();
});

Cypress.Commands.add("messageError", () => {
  cy.get(elements.message.error).should("have.text", "O campo nome deve ser prenchido");
});

  Cypress.Commands.add("messageErrorPassword", () => {
   cy.get(elements.message.errorPassword).should('have.text', 'O campo senha deve ter pelo menos 6 dígitos');
});

  Cypress.Commands.add("messageErrorEmail", () => {
   cy.get(elements.message.errorEmail).should('have.text', 'O campo e-mail deve ser prenchido corretamente');
});


Cypress.Commands.add("messageSucess", (name) => {
  cy.get(elements.message.messageSucess).should("have.text", "Cadastro realizado!");

  cy.get(elements.message.submessage).should("have.text", `Bem-vindo ${name}`);
});
