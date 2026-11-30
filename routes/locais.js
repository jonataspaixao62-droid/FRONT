const express = require("express");
const router = express.Router();
const supabase = require("../config/database");

// GET /api/locais - lista todos os locais.
router.get("/", async (req, res) => {
  const { data, error } = await supabase.from("locais").select("*").order("nome");
  if (error) return res.status(500).json({ erro: error.message });
  return res.status(200).json(data);
});

// GET /api/locais/:id - busca um local pelo ID.
router.get("/:id", async (req, res) => {
  const { data, error } = await supabase.from("locais").select("*").eq("id", req.params.id).maybeSingle();
  if (error) return res.status(500).json({ erro: error.message });
  if (!data) return res.status(404).json({ erro: "Local não encontrado." });
  return res.status(200).json(data);
});

// POST /api/locais - cadastra um local.
router.post("/", async (req, res) => {
  const nome = typeof req.body.nome === "string" ? req.body.nome.trim() : "";
  const descricao = typeof req.body.descricao === "string" ? req.body.descricao.trim() : null;
  if (!nome) return res.status(400).json({ erro: "O nome do local é obrigatório." });

  const { data, error } = await supabase.from("locais").insert({ nome, descricao }).select().single();
  if (error) return res.status(500).json({ erro: error.message });
  return res.status(201).json(data);
});

// PUT /api/locais/:id - atualiza um local.
router.put("/:id", async (req, res) => {
  const nome = typeof req.body.nome === "string" ? req.body.nome.trim() : "";
  const descricao = typeof req.body.descricao === "string" ? req.body.descricao.trim() : null;
  if (!nome) return res.status(400).json({ erro: "O nome do local é obrigatório." });

  const { data, error } = await supabase.from("locais").update({ nome, descricao }).eq("id", req.params.id).select().maybeSingle();
  if (error) return res.status(500).json({ erro: error.message });
  if (!data) return res.status(404).json({ erro: "Local não encontrado." });
  return res.status(200).json(data);
});

// DELETE /api/locais/:id - impede excluir local que ainda tenha itens vinculados.
router.delete("/:id", async (req, res) => {
  const { count, error: countError } = await supabase.from("itens").select("id", { count: "exact", head: true }).eq("local_id", req.params.id);
  if (countError) return res.status(500).json({ erro: countError.message });
  if (count > 0) return res.status(409).json({ erro: "Não é possível excluir um local que possui itens vinculados." });

  const { data, error } = await supabase.from("locais").delete().eq("id", req.params.id).select().maybeSingle();
  if (error) return res.status(500).json({ erro: error.message });
  if (!data) return res.status(404).json({ erro: "Local não encontrado." });
  return res.status(204).send();
});

module.exports = router;
