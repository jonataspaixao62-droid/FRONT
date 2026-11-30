const express = require("express");
const router = express.Router();
const supabase = require("../config/database");

// GET /api/itens - lista itens; aceita filtros ?status=...&categoria=id.
router.get("/", async (req, res) => {
  let consulta = supabase
    .from("itens")
    .select("*, categorias(nome), locais(nome)")
    .order("created_at", { ascending: false });

  if (req.query.status) consulta = consulta.eq("status", req.query.status);
  if (req.query.categoria) consulta = consulta.eq("categoria_id", req.query.categoria);

  const { data, error } = await consulta;
  if (error) return res.status(500).json({ erro: error.message });
  return res.status(200).json(data);
});

// GET /api/itens/:id - busca um item pelo ID.
router.get("/:id", async (req, res) => {
  const { data, error } = await supabase.from("itens").select("*, categorias(nome), locais(nome)").eq("id", req.params.id).maybeSingle();
  if (error) return res.status(500).json({ erro: error.message });
  if (!data) return res.status(404).json({ erro: "Item não encontrado." });
  return res.status(200).json(data);
});

// POST /api/itens - cadastra um item perdido ou encontrado.
router.post("/", async (req, res) => {
  const { descricao, categoria_id, local_id, data_ocorrencia, status } = req.body;
  if (typeof descricao !== "string" || !descricao.trim() || !categoria_id || !local_id || !data_ocorrencia) {
    return res.status(400).json({ erro: "Informe descrição, categoria, local e data da ocorrência." });
  }
  const statusValido = status || "encontrado";
  if (!["perdido", "encontrado"].includes(statusValido)) {
    return res.status(400).json({ erro: "O status deve ser perdido ou encontrado no cadastro." });
  }

  const { data, error } = await supabase.from("itens").insert({
    descricao: descricao.trim(), categoria_id, local_id, data_ocorrencia, status: statusValido
  }).select().single();

  if (error) return res.status(400).json({ erro: error.message });
  return res.status(201).json(data);
});

// PUT /api/itens/:id - edita item, exceto se já foi devolvido.
router.put("/:id", async (req, res) => {
  const { data: existente, error: buscaError } = await supabase.from("itens").select("id,status").eq("id", req.params.id).maybeSingle();
  if (buscaError) return res.status(500).json({ erro: buscaError.message });
  if (!existente) return res.status(404).json({ erro: "Item não encontrado." });
  if (existente.status === "devolvido") return res.status(409).json({ erro: "Um item devolvido não pode ser editado." });

  const { descricao, categoria_id, local_id, data_ocorrencia, status } = req.body;
  if (typeof descricao !== "string" || !descricao.trim() || !categoria_id || !local_id || !data_ocorrencia || !["perdido", "encontrado"].includes(status)) {
    return res.status(400).json({ erro: "Dados inválidos. Informe descrição, categoria, local, data e status perdido ou encontrado." });
  }

  const { data, error } = await supabase.from("itens").update({
    descricao: descricao.trim(), categoria_id, local_id, data_ocorrencia, status
  }).eq("id", req.params.id).select().single();

  if (error) return res.status(400).json({ erro: error.message });
  return res.status(200).json(data);
});

// PATCH /api/itens/:id/devolver - registra quem retirou e a data da devolução.
router.patch("/:id/devolver", async (req, res) => {
  const retirado_por = typeof req.body.retirado_por === "string" ? req.body.retirado_por.trim() : "";
  if (!retirado_por) return res.status(400).json({ erro: "Informe o nome de quem retirou o item." });

  const { data: existente, error: buscaError } = await supabase.from("itens").select("id,status").eq("id", req.params.id).maybeSingle();
  if (buscaError) return res.status(500).json({ erro: buscaError.message });
  if (!existente) return res.status(404).json({ erro: "Item não encontrado." });
  if (existente.status === "devolvido") return res.status(409).json({ erro: "Este item já foi devolvido." });

  const { data, error } = await supabase.from("itens").update({
    status: "devolvido",
    retirado_por,
    data_devolucao: new Date().toISOString()
  }).eq("id", req.params.id).select().single();

  if (error) return res.status(500).json({ erro: error.message });
  return res.status(200).json(data);
});

// DELETE /api/itens/:id - remove um item; itens devolvidos são preservados no histórico.
router.delete("/:id", async (req, res) => {
  const { data: existente, error: buscaError } = await supabase.from("itens").select("id,status").eq("id", req.params.id).maybeSingle();
  if (buscaError) return res.status(500).json({ erro: buscaError.message });
  if (!existente) return res.status(404).json({ erro: "Item não encontrado." });
  if (existente.status === "devolvido") return res.status(409).json({ erro: "Não é possível excluir um item já devolvido." });

  const { error } = await supabase.from("itens").delete().eq("id", req.params.id);
  if (error) return res.status(500).json({ erro: error.message });
  return res.status(204).send();
});

module.exports = router;
