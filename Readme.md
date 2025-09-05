
# Instalar
//para instalar-> npm install -y (pacote node) cria o package.json;
//npm install cypress (crio o package-lock.json)

# Rodar o teste
npx cypress open

# Page object:  cypress.commands.add    //metade do cadastro.cy.js sem page object
-Organização
-Reaproveitamento de código
-Manutenção facilitada

# Instalar report
npm install cypress-mochawesome-reporter 
npx cypress run --reporter mochawesome    //roda local

# .Env .gitignore
instalando plugin para .env -> npm install cypress-dotenv --save-dev

e ADD no cypress.config.js:

const dotenvPlugin = require('cypress-dotenv');
module.exports = {
  e2e: {
    setupNodeEvents(on, config) {
      config = dotenvPlugin(config);
      return config;
    }
  }
};