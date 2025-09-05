// cypress.config.js
const { defineConfig } = require("cypress");
const dotenvPlugin = require('cypress-dotenv');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://automationpratice.com.br/',
    defaultCommandTimeout: 7000,
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: {
      reportDir: 'cypress/reports',
      charts: true,
      reportPageTitle: 'Relatório Cypress',
      embeddedScreenshots: true,
      inlineAssets: true,
    },
    setupNodeEvents(on, config) {
      // A ordem é importante. Carregue as variáveis antes de qualquer outra coisa.
      config = dotenvPlugin(config);
      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    },
    env: {
      // Você pode deixar vazio, o plugin irá preencher com o .env
    }
  },
});

//se eu quiser colocar um timeOut padrão do projeto
//coloco embaixo do baseURL
//defaultCommandTimeout: 5000,

