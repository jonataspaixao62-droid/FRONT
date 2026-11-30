const express = require("express");
const router = express.Router();
const supabase = require("../config/database");

// GET /api/categorias - lista todas as categorias.
router.get("/", async (req, res) => {
  const { data, error } = await supabase.from("categorias").select("*").order("nome");
  if (error) return res.status(500).json({ erro: error.message });
  return res.status(200).json(data);
});

// GET /api/categorias/:id - busca uma categoria pelo ID.
router.get("/:id", async (req, res) => {
  const { data, error } = await supabase.from("categorias").select("*").eq("id", req.params.id).maybeSingle();
  if (error) return res.status(500).json({ erro: error.message });
  if (!data) return res.status(404).json({ erro: "Categoria não encontrada." });
  return res.status(200).json(data);
});

// POST /api/categorias - cria uma categoria.
router.post("/", async (req, res) => {
  const nome = typeof req.body.nome === "string" ? req.body.nome.trim() : "";
  const descricao = typeof req.body.descricao === "string" ? req.body.descricao.trim() : null;
  if (!nome) return res.status(400).json({ erro: "O nome da categoria é obrigatório." });

  const { data, error } = await supabase.from("categorias").insert({ nome, descricao }).select().single();
  if (error) return res.status(500).json({ erro: error.message });
  return res.status(201).json(data);
});

// PUT /api/categorias/:id - atualiza uma categoria.
router.put("/:id", async (req, res) => {
  const nome = typeof req.body.nome === "string" ? req.body.nome.trim() : "";
  const descricao = typeof req.body.descricao === "string" ? req.body.descricao.trim() : null;
  if (!nome) return res.status(400).json({ erro: "O nome da categoria é obrigatório." });

  const { data, error } = await supabase.from("categorias").update({ nome, descricao }).eq("id", req.params.id).select().maybeSingle();
  if (error) return res.status(500).json({ erro: error.message });
  if (!data) return res.status(404).json({ erro: "Categoria não encontrada." });
  return res.status(200).json(data);
});

// DELETE /api/categorias/:id - impede excluir categoria vinculada a algum item.
router.delete("/:id", async (req, res) => {
  const { count, error: countError } = await supabase.from("itens").select("id", { count: "exact", head: true }).eq("categoria_id", req.params.id);
  if (countError) return res.status(500).json({ erro: countError.message });
  if (count > 0) return res.status(409).json({ erro: "Não é possível excluir uma categoria que possui itens vinculados." });

  const { data, error } = await supabase.from("categorias").delete().eq("id", req.params.id).select().maybeSingle();
  if (error) return res.status(500).json({ erro: error.message });
  if (!data) return res.status(404).json({ erro: "Categoria não encontrada." });
  return res.status(204).send();
});

module.exports = router;
