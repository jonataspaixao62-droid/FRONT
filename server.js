// Carrega as variáveis do arquivo .env antes de iniciar a aplicação.
require("dotenv").config();

const express = require("express");
const path = require("path");
const categoriasRoutes = require("./routes/categorias");
const locaisRoutes = require("./routes/locais");
const itensRoutes = require("./routes/itens");

const app = express();
const PORT = process.env.PORT || 3000;

// Permite receber JSON no corpo das requisições.
app.use(express.json());

// Disponibiliza os arquivos da interface web.
app.use(express.static(path.join(__dirname, "public")));

// Rota simples para verificar se a API está funcionando.
app.get("/api", (req, res) => {
  res.status(200).json({ mensagem: "API Achados & Perdidos funcionando." });
});

// Organiza as rotas por recurso.
app.use("/api/categorias", categoriasRoutes);
app.use("/api/locais", locaisRoutes);
app.use("/api/itens", itensRoutes);

// Trata rotas inexistentes.
app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada." });
});

// Trata erros inesperados sem expor detalhes internos ao usuário.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ erro: "Erro interno do servidor." });
});

app.listen(PORT, () => {
  console.log(`Servidor iniciado em http://localhost:${PORT}`);
});
