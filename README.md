<div align="center">
  <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="NestJS Logo">
  <h1>Notely API</h1>
  <p>Uma API RESTful robusta para um sistema de blog/anotações, construída com NestJS.</p>
  
  <p>
    <img alt="GitHub language count" src="https://img.shields.io/github/languages/count/gacneto/notely-backend?color=%2300A8E8">
    <img alt="GitHub top language" src="https://img.shields.io/github/languages/top/gacneto/notely-backend?color=%2300A8E8">
    <img alt="Repository size" src="https://img.shields.io/github/repo-size/gacneto/notely-backend?color=%2300A8E8">
    <img alt="License" src="https://img.shields.io/github/license/gacneto/notely-backend?color=%2300A8E8">
  </p>
</div>

---

## ✒️ Sobre o Projeto

**Notely** é uma API completa para uma plataforma de blog, desenvolvida para ser escalável, testável e segura. O projeto implementa funcionalidades essenciais como autenticação de usuários baseada em JWT, gerenciamento de posts e comentários, e uma suíte de testes completa para garantir a confiabilidade do código.

Esta API foi construída seguindo as melhores práticas de desenvolvimento com NestJS, utilizando uma arquitetura modular e injeção de dependência para um código limpo e de fácil manutenção.

---

## ✨ Funcionalidades Principais

* ✅ **Autenticação e Autorização**: Sistema completo com registro e login de usuários usando JWT (JSON Web Tokens).
* ✅ **Gerenciamento de Usuários**: Criação de usuários com senhas criptografadas (bcrypt).
* ✅ **CRUD de Posts**: Usuários autenticados podem criar, ler, atualizar e deletar seus próprios posts.
* ✅ **Sistema de Comentários**: Usuários autenticados podem comentar nos posts.
* ✅ **Testes Automatizados**: Suíte de testes unitários e de integração com Jest e Supertest.
* ✅ **Documentação de API**: Geração automática de documentação interativa com Swagger (OpenAPI).
* ✅ **Banco de Dados com Docker**: Ambiente de desenvolvimento consistente com PostgreSQL gerenciado via Docker Compose.
* ✅ **Validação de Dados**: Validação de entrada usando DTOs (Data Transfer Objects) e `class-validator`.

---

## 🛠️ Tecnologias Utilizadas

Este projeto foi desenvolvido com as seguintes tecnologias:

* **Backend**: NestJS, TypeScript
* **Banco de Dados**: PostgreSQL, TypeORM
* **Autenticação**: Passport.js (JWT Strategy)
* **Testes**: Jest, Supertest
* **Containerização**: Docker, Docker Compose
* **Validação**: class-validator, class-transformer
* **Documentação**: Swagger

---

## 🚀 Como Rodar a API

Siga os passos abaixo para configurar e rodar o projeto em seu ambiente de desenvolvimento.

### **Pré-requisitos**

* [Node.js](https://nodejs.org/en/) (v16 ou superior)
* [Docker](https://www.docker.com/get-started/) e [Docker Compose](https://docs.docker.com/compose/install/)
* Um cliente de API como [Postman](https://www.postman.com/) ou [Insomnia](https://insomnia.rest/)

### **Passo a Passo**

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/gacneto/notely-backend.git](https://github.com/gacneto/notely-backend.git)
    cd notely-backend
    ```

2.  **Crie o arquivo de variáveis de ambiente:**
    * Copie o arquivo de exemplo `.env.example` para um novo arquivo chamado `.env`.
    * ```bash
        cp .env.example .env
        ```
    * Abra o arquivo `.env` e, se necessário, ajuste as variáveis (as padrões devem funcionar com o Docker Compose).

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Inicie o banco de dados com Docker:**
    * Este comando irá criar e iniciar um container com o PostgreSQL em segundo plano.
    * ```bash
        docker-compose up -d
        ```

5.  **Rode a aplicação NestJS:**
    ```bash
    npm run start:dev
    ```

6.  **Pronto!** A API estará rodando em `http://localhost:3000`.

---

## 📖 Documentação da API (Swagger)

Com a aplicação rodando, a documentação interativa da API, gerada pelo Swagger, está disponível em:

**[http://localhost:3000/api](http://localhost:3000/api)**

Você pode usar esta interface para visualizar todos os endpoints, seus DTOs e testar a API diretamente pelo navegador.

---

## ✅ Executando os Testes

Para garantir a qualidade e o funcionamento correto da API, execute a suíte de testes:

* **Rodar todos os testes:**
    ```bash
    npm run test
    ```

* **Rodar os testes em modo "watch" (observação):**
    ```bash
    npm run test -- --watch
    ```

* **Verificar a cobertura de testes:**
    ```bash
    npm run test:cov
    ```

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE.md) para mais detalhes.