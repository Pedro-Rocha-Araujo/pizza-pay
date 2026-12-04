# 🍕 PizzaPay

API REST desenvolvida como resposta a um desafio técnico para uma vaga de Desenvolvedor Back-end Júnior. O projeto tem como objetivo gerenciar usuários, produtos, pedidos e pagamentos de uma pizzaria, integrando um gateway externo para geração de pagamentos via PIX.

## 🚀 Funcionalidades

### Usuários
- Cadastro de usuários.
- Login com autenticação JWT.
- Consulta do perfil do usuário autenticado.

### Produtos
- Cadastro de produtos.
- Listagem de produtos disponíveis e indisponíveis.
- Consulta dos detalhes de um produto específico.

### Pedidos
- Criação de pedidos com múltiplos produtos.
- Cálculo automático do valor total.
- Listagem dos pedidos do usuário autenticado.
- Consulta dos detalhes de um pedido.

### Pagamentos
- Geração de pagamentos via PIX.
- Integração com o gateway Juntos Se Faz.
- Armazenamento dos pagamentos no banco de dados.
- Consulta dos dados de um pagamento.
- Consulta do pagamento junto ao gateway.
- Simulação da aprovação de pagamentos para fins de demonstração.

## 🛠️ Tecnologias utilizadas

- **Node.js e Express:** construção da API REST.
- **TypeScript:** tipagem estática e maior segurança no desenvolvimento.
- **PostgreSQL:** banco de dados relacional.
- **Prisma ORM:** comunicação e gerenciamento do banco de dados.
- **Docker:** execução do banco de dados em ambiente isolado.
- **Zod:** validação dos dados recebidos pela API.
- **JWT:** autenticação dos usuários.
- **Bcrypt:** criptografia das senhas.
- **Axios:** comunicação com o gateway de pagamento.
- **Swagger:** documentação e testes dos endpoints.
- **Insomnia:** testes e organização das requisições durante o desenvolvimento.

## 🏗️ Arquitetura

O projeto utiliza uma arquitetura baseada em MVC, organizada em camadas para separar as responsabilidades:

- **Routes:** definição dos endpoints da aplicação.
- **Controllers:** recebimento das requisições e envio das respostas.
- **Services:** implementação das regras de negócio.
- **Middlewares:** autenticação e validação das requisições.
- **Schemas:** definição das validações utilizando Zod.
- **Providers:** comunicação com serviços externos.
- **Config:** configurações e inicialização de recursos, como o Prisma.

Essa organização facilita a manutenção, reutilização e evolução do código.

## ⚙️ Instalação e execução

### Pré-requisitos

Antes de começar, tenha instalado:

- Node.js
- npm
- Docker e Docker Compose
- Git

### 1. Clone o repositório

```bash
git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
```

Entre na pasta do projeto:

```bash
cd gateway-pagamento
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.

```env
DATABASE_URL="postgresql://postgres:pizzapay123@localhost:5432/pizzapay?schema=public"
PORT=4000
JUNTOS_SE_FAZ_TOKEN="seu_token_aqui"
JWT_SECRET="sua_chave_secreta"
```

**Descrição das variáveis:**

| Variável | Descrição |
|---|---|
| DATABASE_URL | URL de conexão com o PostgreSQL |
| PORT | Porta utilizada pela API |
| JUNTOS_SE_FAZ_TOKEN | Token de autenticação do gateway |
| JWT_SECRET | Chave utilizada para assinar os tokens JWT |

### 4. Inicie o banco de dados

O projeto utiliza Docker Compose para executar o PostgreSQL.

```bash
docker compose up -d
```

A configuração do banco está definida no arquivo `docker-compose.yml`.

### 5. Execute as migrations

```bash
npx prisma migrate dev
```

Gere o Prisma Client:

```bash
npx prisma generate
```

### 6. Execute a aplicação

Para iniciar em ambiente de desenvolvimento:

```bash
npm run dev
```

A API estará disponível em:

```text
http://localhost:4000
```

## 💳 Integração de pagamentos

A integração escolhida foi o **Juntos Se Faz**, utilizando a API de pagamentos PIX.

O fluxo de pagamento funciona da seguinte maneira:

1. O usuário cria um pedido.
2. A API calcula o valor total e armazena o pedido no PostgreSQL.
3. O usuário solicita a geração de um pagamento PIX.
4. A aplicação envia os dados do pedido ao gateway Juntos Se Faz.
5. O gateway retorna os dados do pagamento, incluindo seu identificador externo e código PIX.
6. A aplicação armazena essas informações e mantém o pagamento com status `PENDING`.

**Confirmação do pagamento:** como o ambiente de testes disponibilizado pelo gateway utiliza respostas simuladas e não realiza confirmações financeiras reais, foi implementada uma funcionalidade própria para simular a aprovação de pagamentos. Essa funcionalidade atualiza o pagamento para `APPROVED` e o pedido para `PAID`, permitindo demonstrar o fluxo completo da aplicação.

A simulação não representa uma confirmação real do gateway e deve ser utilizada exclusivamente para desenvolvimento e demonstração.

## 📚 Documentação da API

A documentação foi desenvolvida utilizando Swagger UI.

Com a aplicação em execução, acesse:

[http://localhost:4000/api-docs](http://localhost:4000/api-docs)

Através da interface é possível:

- Consultar os endpoints disponíveis.
- Visualizar os parâmetros e formatos esperados.
- Consultar exemplos de requisições e respostas.
- Autorizar requisições utilizando o token JWT.
- Testar os endpoints diretamente pelo navegador.

Para testar as rotas protegidas, primeiro realize o cadastro e o login. Utilize o token retornado no botão **Authorize** do Swagger.

## 🧪 Testes

Os testes manuais das rotas foram realizados durante o desenvolvimento utilizando Insomnia.

## 🤖 Uso de inteligência artificial

O ChatGPT foi utilizado como ferramenta de apoio durante o desenvolvimento, atuando como guia para esclarecer dúvidas, auxiliar na implementação de funcionalidades e revisar trechos de código.

Desde o início, foram definidos a arquitetura, as tecnologias e o escopo do projeto. As sugestões geradas foram analisadas e adaptadas conforme as necessidades da aplicação, buscando compreender as soluções implementadas e reduzir possíveis erros.

## 🌐 Deploy

Até o momento, a aplicação está disponível apenas em ambiente local.

A documentação pode ser acessada após iniciar o servidor:

[http://localhost:4000/api-docs](http://localhost:4000/api-docs)
