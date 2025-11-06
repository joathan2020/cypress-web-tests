# 🧪 Desafio de Automação de Testes com Cypress

## 📋 Descrição do Projeto
Este projeto foi desenvolvido como parte de uma avaliação prática de automação de testes utilizando **Cypress**.  
O objetivo é validar cenários críticos do e-commerce [EBAC Shop](https://lojaebac.ebaconline.art.br), cobrindo funcionalidades essenciais como **Login** e **Pedidos**, aplicando boas práticas de organização e reutilização de código.

---

## 🏗️ Estrutura do Projeto

```
DESAFIO-CYPRESS-QA/
│
├── cypress/
│   ├── e2e/
│   │   ├── 01login/
│   │   │   ├── 01loginValido.cy.js        # Cenário de login com sucesso
│   │   │   └── 02loginInvalido.cy.js      # Cenário de login com credenciais inválidas
│   │   ├── 02pedidos/
│   │   │   └── 01realizarpedido.cy.js     # Fluxo completo de realização de pedido
│   │
│   ├── fixtures/
│   │   └── example.json                   # Massa de dados para os testes
│   │
│   ├── support/
│   │   ├── commands.js                    # Comandos customizados reutilizáveis
│   │   ├── e2e.js                         # Configurações globais de testes
│   │   └── elements.js                    # Mapeamento de elementos da aplicação
│
├── cypress.config.js                      # Configuração principal do Cypress
├── cypress.env.json                       # Variáveis de ambiente (URLs, usuários, etc.)
├── package.json                           # Dependências e scripts npm
├── package-lock.json                      # Controle de versões de dependências
└── node_modules/                          # Módulos instalados
```

---

## ⚙️ Tecnologias Utilizadas
- [Cypress](https://www.cypress.io/) — Framework de testes E2E
- [Node.js](https://nodejs.org/)
- [JavaScript ES6+](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- Git / GitHub para versionamento

---

## 🚀 Como Executar o Projeto

### 1️⃣ Clonar o repositório
```bash
git clone https://github.com/seuusuario/desafio-cypress-qa.git
cd desafio-cypress-qa
```

### 2️⃣ Instalar as dependências
```bash
npm install
```

### 3️⃣ Executar os testes no modo interativo
```bash
npx cypress open
```

### 4️⃣ Executar os testes no modo headless (terminal)
```bash
npx cypress run
```

---

## 🔧 Configurações de Ambiente

O arquivo `cypress.env.json` contém variáveis de ambiente como URLs e credenciais:

```json
{
  "URLS": {
    "urllogin": "https://lojaebac.ebaconline.art.br/minha-conta/",
    "urlhome": "https://lojaebac.ebaconline.art.br/"
  },
  "validUser": "fulano@qa.com",
  "validPassword": "teste@123"
}
```

---

## 🧠 Cenários Automatizados

### 📂 Login
- ✅ `01loginValido.cy.js` — Login com credenciais válidas  
- 🚫 `02loginInvalido.cy.js` — Validação de login inválido

### 📦 Pedidos
- 🛒 `01realizarpedido.cy.js` — Realiza um pedido completo validando etapas de checkout

---

## 🧩 Boas Práticas Implementadas
- Page Objects e comandos customizados para reuso  
- Separação clara por módulos (Login, Pedidos, etc.)  
- Validação de elementos e mensagens de sucesso/erro  
- Fixtures para massa de dados dinâmica  
- Configurações via `cypress.env.json`

---

## 🧑‍💻 Autor
**Joathan Julio Corrêa Xavier**  
Quality Assurance Engineer  
🔗 [LinkedIn](https://linkedin.com/in/joathanxavier)  
📧 jottaav ier93@gmail.com