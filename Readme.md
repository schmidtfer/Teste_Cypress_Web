# Projeto de Automação Web utilizando o Cypress
Simulei o fluxo de acesso à homepage, login e cadastro de um site.

🔹Implementei o Faker.js para gerar dados de usuário dinâmicos e fictícios (nome, e-mail, senha) a cada execução para realizar o cadastro, o que evita a dependência de dados estáticos e torna os testes mais resilientes. 

🔹Utilizei a abordagem de Commands.js para organizar e estruturar os testes. Essa abordagem permitiu criar comandos personalizados que encapsulam a lógica de interação com os elementos da página, tornando os testes mais legíveis, reutilizáveis e fáceis de manter.

🔹No projeto, também utilizei fixtures, com o objetivo de criar e gerenciar dados de teste de forma externa, ao invés de inserir diretamente no código, eu os armazenei em arquivos JSON.

🔹 Integrei o reporter Mochawesome para gerar relatórios de teste em HTML, proporcionando uma visualização clara dos resultados. ✅


# Instalação
 npm install -y (pacote node) cria o package.json;
npm install cypress (cria o package-lock.json, gitigonre)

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