# Achados & Perdidos do Campus

Sistema web para gerenciamento de objetos perdidos e encontrados no ambiente acadêmico, desenvolvido para facilitar o registro, a localização e a devolução de pertences aos seus respectivos donos.

## 1. Sobre o projeto

O **Achados & Perdidos do Campus** é uma aplicação que permite cadastrar objetos perdidos ou encontrados dentro da faculdade, consultar os registros disponíveis e acompanhar o processo de devolução.

O sistema possui uma interface web integrada a uma API REST, responsável por processar as operações e realizar a comunicação com o banco de dados.

## 2. Funcionalidades

- Cadastro e consulta de objetos.
- Atualização e exclusão de registros.
- Cadastro e gerenciamento de categorias.
- Cadastro e gerenciamento de locais.
- Filtros por situação e categoria.
- Registro da devolução de objetos.
- Armazenamento persistente dos dados no Supabase.
- Interface para visualização e gerenciamento dos itens.

## 3. Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| Node.js | Ambiente de execução JavaScript |
| Express | Desenvolvimento da API REST |
| Supabase | Serviço de banco de dados |
| PostgreSQL | Banco de dados relacional |
| HTML5 | Estrutura da interface |
| CSS3 | Estilização |
| JavaScript | Funcionalidades e interatividade |
| Nodemon | Reinicialização automática do servidor durante o desenvolvimento |

## 4. Estrutura do projeto

```text
achados-perdidos-campus/
│
├── config/
│   └── supabase.js
│
├── routes/
│   ├── categorias.js
│   ├── locais.js
│   └── itens.js
│
├── public/
│   ├── index.html
│   ├── css/
│   └── js/
│
├── supabase/
│   └── schema.sql
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## 5. Pré-requisitos

Para executar o projeto, é necessário possuir:

- Node.js instalado.
- npm disponível no terminal.
- Conta e projeto criado no Supabase.
- Visual Studio Code ou outro editor de código.

## 6. Instalação e execução

### 6.1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do projeto:

```bash
cd achados-perdidos-campus
```

### 6.2. Instalar as dependências

```bash
npm install
```

### 6.3. Configurar as variáveis de ambiente

Crie um arquivo chamado `.env` na raiz do projeto, utilizando o `.env.example` como referência.

Configure as seguintes informações:

```env
PORT=3000
SUPABASE_URL=sua_url_do_supabase
SUPABASE_ANON_KEY=sua_chave_publica
```

Substitua os valores pelos dados correspondentes ao seu projeto Supabase.

**Importante:** o arquivo `.env` contém credenciais de acesso e não deve ser enviado ao GitHub. O arquivo `.env.example` deve ser mantido no repositório sem credenciais reais.

### 6.4. Configurar o banco de dados

1. Acesse o painel do Supabase.
2. Entre no SQL Editor.
3. Abra o arquivo `supabase/schema.sql`.
4. Copie o conteúdo SQL.
5. Execute o script para criar a estrutura do banco de dados.

### 6.5. Executar a aplicação

Inicie o servidor:

```bash
npm run dev
```

O servidor estará disponível em:

```text
http://localhost:3000
```

A aplicação poderá ser acessada pelo navegador nesse endereço.

## 7. API REST – Endpoints

A API utiliza o padrão REST para disponibilizar operações de consulta, cadastro, atualização e exclusão dos recursos.

**URL base:**

```text
http://localhost:3000/api
```

### 7.1. Categorias

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/categorias` | Lista todas as categorias |
| GET | `/api/categorias/:id` | Consulta uma categoria específica |
| POST | `/api/categorias` | Cadastra uma categoria |
| PUT | `/api/categorias/:id` | Atualiza uma categoria |
| DELETE | `/api/categorias/:id` | Exclui uma categoria |

Exemplo de cadastro:

```json
{
  "nome": "Eletrônicos"
}
```

### 7.2. Locais

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/locais` | Lista os locais cadastrados |
| GET | `/api/locais/:id` | Consulta um local específico |
| POST | `/api/locais` | Cadastra um local |
| PUT | `/api/locais/:id` | Atualiza um local |
| DELETE | `/api/locais/:id` | Exclui um local |

Exemplo de cadastro:

```json
{
  "nome": "Bloco A"
}
```

### 7.3. Itens

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/itens` | Lista os itens cadastrados |
| GET | `/api/itens/:id` | Consulta um item específico |
| POST | `/api/itens` | Cadastra um item |
| PUT | `/api/itens/:id` | Atualiza um item |
| DELETE | `/api/itens/:id` | Exclui um item |
| PATCH | `/api/itens/:id/devolver` | Registra a devolução de um item |

Exemplo de cadastro:

```json
{
  "descricao": "Garrafa térmica azul",
  "categoria_id": 1,
  "local_id": 2,
  "data_ocorrencia": "2026-11-29",
  "status": "encontrado"
}
```

Exemplo de consulta com filtros:

```http
GET /api/itens?status=encontrado&categoria=1
```

O filtro permite consultar itens de acordo com sua situação e categoria.

Exemplo de registro de devolução:

```json
{
  "retirado_por": "Nome do responsável"
}
```

O registro da devolução deve armazenar também a data correspondente, conforme a implementação da API.

## 8. Regras de negócio

O sistema implementa regras para manter a consistência dos registros:

- Um item pode possuir os estados perdido, encontrado ou devolvido.
- Um item já devolvido não pode ser editado.
- Um item já devolvido não pode ser devolvido novamente.
- Uma categoria que possua itens vinculados não pode ser excluída.
- As operações devem validar os dados recebidos antes de persistir as informações.

As restrições de negócio devem retornar os códigos HTTP correspondentes, incluindo `409 Conflict` para operações incompatíveis com o estado atual dos registros.

## 9. Códigos de resposta HTTP

| Código | Significado |
|---|---|
| 200 | Operação realizada com sucesso |
| 201 | Registro criado com sucesso |
| 400 | Dados inválidos ou requisição incorreta |
| 404 | Registro não encontrado |
| 409 | Conflito com uma regra de negócio |
| 500 | Erro interno do servidor |

## 10. Testes da API

Os endpoints podem ser testados utilizando ferramentas de requisição HTTP, como Thunder Client, disponível como extensão do Visual Studio Code.

Exemplo de teste:

**Consultar categorias**

```http
GET http://localhost:3000/api/categorias
```

**Cadastrar um item**

```http
POST http://localhost:3000/api/itens
Content-Type: application/json
```

Utilize o exemplo de JSON apresentado na seção de itens.

**Consultar itens encontrados**

```http
GET http://localhost:3000/api/itens?status=encontrado
```

Os testes permitem verificar as respostas HTTP, a validação das informações e a persistência dos dados no Supabase.

## 11. Banco de dados

O projeto utiliza o Supabase como serviço de hospedagem do banco de dados PostgreSQL.

Os dados são organizados em três recursos principais:

- **Categorias:** classificação dos objetos cadastrados.
- **Locais:** identificação dos espaços onde os objetos foram perdidos ou encontrados.
- **Itens:** informações dos objetos, incluindo descrição, categoria, local, data e situação.

As relações entre os recursos permitem associar cada item à sua respectiva categoria e localização.

## 12. Segurança e configuração

As credenciais de acesso ao banco de dados são armazenadas em variáveis de ambiente.

O arquivo `.env` deve permanecer fora do controle de versão, sendo protegido pelo `.gitignore`.

O repositório disponibiliza o `.env.example` para orientar a configuração do ambiente de desenvolvimento.

## 13. Considerações finais

O Achados & Perdidos do Campus foi desenvolvido com o objetivo de aplicar conceitos de desenvolvimento de APIs REST, integração com banco de dados relacional, operações CRUD e implementação de regras de negócio.

A aplicação demonstra a integração entre tecnologias JavaScript e um banco de dados hospedado na nuvem, oferecendo uma solução para facilitar a gestão de objetos perdidos e encontrados no ambiente acadêmico.

---

**Projeto acadêmico – Desenvolvimento de APIs**

**Tecnologias principais:** Node.js, Express e Supabase.
