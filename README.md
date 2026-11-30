# Achados & Perdidos do Campus

API REST e interface web para registrar, consultar e gerenciar objetos perdidos e encontrados no campus.

## Tecnologias
- Node.js e Express
- Supabase (PostgreSQL)
- HTML, CSS e JavaScript (Fetch API e DOM)

## Requisitos
- Node.js instalado
- Projeto criado no Supabase

## Instalação
1. Extraia o projeto.
2. Abra a pasta no VS Code.
3. Execute `npm install`.
4. Copie `.env.example` para `.env`.
5. Preencha `SUPABASE_URL` e `SUPABASE_ANON_KEY` com os dados do projeto Supabase.
6. No Supabase, abra SQL Editor e execute o conteúdo de `supabase/schema.sql`.
7. Execute `npm run dev`.
8. Acesse `http://localhost:3000`.

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/categorias` | Listar categorias |
| GET | `/api/categorias/:id` | Buscar categoria por ID |
| POST | `/api/categorias` | Criar categoria |
| PUT | `/api/categorias/:id` | Atualizar categoria |
| DELETE | `/api/categorias/:id` | Excluir categoria (409 se vinculada) |
| GET | `/api/locais` | Listar locais |
| GET | `/api/locais/:id` | Buscar local por ID |
| POST | `/api/locais` | Criar local |
| PUT | `/api/locais/:id` | Atualizar local |
| DELETE | `/api/locais/:id` | Excluir local (409 se vinculado) |
| GET | `/api/itens` | Listar itens |
| GET | `/api/itens?status=encontrado` | Filtrar por status |
| GET | `/api/itens?categoria=1` | Filtrar por categoria |
| GET | `/api/itens/:id` | Buscar item por ID |
| POST | `/api/itens` | Criar item |
| PUT | `/api/itens/:id` | Atualizar item (409 se devolvido) |
| PATCH | `/api/itens/:id/devolver` | Registrar devolução |
| DELETE | `/api/itens/:id` | Excluir item (409 se devolvido) |

## Exemplos de corpo

### POST /api/itens
```json
{
  "descricao": "Garrafa térmica azul",
  "categoria_id": 1,
  "local_id": 2,
  "data_ocorrencia": "2026-11-29",
  "status": "encontrado"
}
```

### PATCH /api/itens/:id/devolver
```json
{
  "retirado_por": "Nome da pessoa"
}
```

## Códigos HTTP
- 200: consulta/atualização realizada
- 201: registro criado
- 204: exclusão realizada
- 400: dados inválidos
- 404: registro não encontrado
- 409: conflito com regra de negócio
- 500: erro inesperado

## Observações
- Nunca envie o arquivo `.env` ao GitHub.
- Este projeto é um ponto de partida acadêmico. Revise as políticas RLS do Supabase antes de disponibilizar o sistema publicamente.
- O usuário que executa o projeto deve compreender e testar cada rota antes da apresentação.
