
//#uma boa prática é dividir os elementos (botão, mensagens) das
//e as ações/métodos/funções. Aí posso criar um OBJETO
const elements = {
  buttons: {
    Login: '#btnLogin'   //não pode ter o mesmo nome de outro comando do cadastro-commands.js
  },
   fields: { //campo
    email:'#user',
    password: '#password',
   },
   message: {
    error: "#errorMessageFirstName",
    errorPassword: ".errorLabel",
    messageSucess:"#swal2-title",
    submessage:"#swal2-html-container",
  }
}

Cypress.Commands.add('acessarLogin' , () => {
    cy.visit('/login')
})


Cypress.Commands.add('preencherEmailLogin', (email) => {
    cy.get(elements.fields.email).type(email)
        .should('be.visible')
})

Cypress.Commands.add('preencherSenhaLogin', (password) => {
    cy.get(elements.fields.password).type(password)
      .should('be.visible')
})

Cypress.Commands.add('salvarLogin', () => {
   cy.get(elements.buttons.Login)
    .click()
})


Cypress.Commands.add('validarMensagemSucesso', () => {
    cy.get('#swal2-title').should('have.text', 'Login realizado')
})

Cypress.Commands.add('validarEmailInvalido', () => {
  cy.get('.invalid_input').should('have.text', 'E-mail inválido.')
})

Cypress.Commands.add('validarSenhaInvalida', () => {
  cy.get('.invalid_input').should('have.text', 'Senha inválida.')
})