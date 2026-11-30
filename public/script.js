// O front-end conversa com a API usando fetch e atualiza a página pelo DOM.
const API = "/api";
const lista = document.querySelector("#lista-itens");
const formularioArea = document.querySelector("#area-formulario");
const formulario = document.querySelector("#form-item");
const mensagem = document.querySelector("#mensagem");

async function requisicao(url, opcoes = {}) {
  const resposta = await fetch(url, {
    ...opcoes,
    headers: { "Content-Type": "application/json", ...(opcoes.headers || {}) }
  });
  if (resposta.status === 204) return null;
  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) throw new Error(corpo.erro || "Não foi possível concluir a operação.");
  return corpo;
}

function avisar(texto, erro = false) {
  mensagem.textContent = texto;
  mensagem.style.color = erro ? "#a33b35" : "#167d68";
}

async function carregarOpcoes() {
  const [categorias, locais] = await Promise.all([
    requisicao(`${API}/categorias`),
    requisicao(`${API}/locais`)
  ]);
  const categoria = document.querySelector("#categoria");
  const filtro = document.querySelector("#filtro-categoria");
  const local = document.querySelector("#local");
  categoria.innerHTML = '<option value="">Selecione</option>';
  filtro.innerHTML = '<option value="">Todas</option>';
  local.innerHTML = '<option value="">Selecione</option>';

  categorias.forEach(item => {
    categoria.add(new Option(item.nome, item.id));
    filtro.add(new Option(item.nome, item.id));
  });
  locais.forEach(item => local.add(new Option(item.nome, item.id)));
}

async function carregarItens() {
  try {
    const params = new URLSearchParams();
    const status = document.querySelector("#filtro-status").value;
    const categoria = document.querySelector("#filtro-categoria").value;
    if (status) params.set("status", status);
    if (categoria) params.set("categoria", categoria);

    const itens = await requisicao(`${API}/itens?${params.toString()}`);
    lista.innerHTML = "";

    if (!itens.length) {
      lista.innerHTML = '<div class="item"><p>Nenhum item encontrado com esses filtros.</p></div>';
      return;
    }

    itens.forEach(item => {
      const card = document.createElement("article");
      card.className = "item";

      const titulo = document.createElement("h3");
      titulo.textContent = item.descricao;

      const selo = document.createElement("span");
      selo.className = `selo ${item.status}`;
      selo.textContent = item.status;

      const categoriaTexto = item.categorias?.nome || "Categoria";
      const localTexto = item.locais?.nome || "Local";
      const detalhes = document.createElement("p");
      detalhes.textContent = `Categoria: ${categoriaTexto} • Local: ${localTexto}`;

      const data = document.createElement("p");
      data.textContent = `Data: ${item.data_ocorrencia}`;

      card.append(titulo, selo, detalhes, data);

      if (item.retirado_por) {
        const retirada = document.createElement("p");
        retirada.textContent = `Retirado por: ${item.retirado_por}`;
        card.append(retirada);
      }

      const acoes = document.createElement("div");
      acoes.className = "acoes";

      if (item.status !== "devolvido") {
        const editar = document.createElement("button");
        editar.className = "botao secundario";
        editar.textContent = "Editar";
        editar.addEventListener("click", () => preencherFormulario(item));

        const devolver = document.createElement("button");
        devolver.className = "botao";
        devolver.textContent = "Devolver";
        devolver.addEventListener("click", () => devolverItem(item.id));

        const excluir = document.createElement("button");
        excluir.className = "botao secundario";
        excluir.textContent = "Excluir";
        excluir.addEventListener("click", () => excluirItem(item.id));

        acoes.append(editar, devolver, excluir);
      }
      card.append(acoes);
      lista.append(card);
    });
  } catch (erro) {
    avisar(erro.message, true);
  }
}

function abrirFormulario() {
  formulario.reset();
  document.querySelector("#item-id").value = "";
  document.querySelector("#titulo-formulario").textContent = "Cadastrar item";
  formularioArea.classList.remove("oculto");
  formularioArea.scrollIntoView({ behavior: "smooth" });
}

function preencherFormulario(item) {
  document.querySelector("#item-id").value = item.id;
  document.querySelector("#descricao").value = item.descricao;
  document.querySelector("#categoria").value = item.categoria_id;
  document.querySelector("#local").value = item.local_id;
  document.querySelector("#data-ocorrencia").value = item.data_ocorrencia;
  document.querySelector("#status").value = item.status;
  document.querySelector("#titulo-formulario").textContent = "Editar item";
  formularioArea.classList.remove("oculto");
  formularioArea.scrollIntoView({ behavior: "smooth" });
}

formulario.addEventListener("submit", async evento => {
  evento.preventDefault();
  const id = document.querySelector("#item-id").value;
  const dados = {
    descricao: document.querySelector("#descricao").value,
    categoria_id: document.querySelector("#categoria").value,
    local_id: document.querySelector("#local").value,
    data_ocorrencia: document.querySelector("#data-ocorrencia").value,
    status: document.querySelector("#status").value
  };

  try {
    await requisicao(id ? `${API}/itens/${id}` : `${API}/itens`, {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(dados)
    });
    formularioArea.classList.add("oculto");
    avisar(id ? "Item atualizado com sucesso." : "Item cadastrado com sucesso.");
    await carregarItens();
  } catch (erro) {
    avisar(erro.message, true);
  }
});

async function devolverItem(id) {
  const retirado_por = prompt("Nome de quem retirou o item:");
  if (!retirado_por || !retirado_por.trim()) return;
  try {
    await requisicao(`${API}/itens/${id}/devolver`, {
      method: "PATCH",
      body: JSON.stringify({ retirado_por: retirado_por.trim() })
    });
    avisar("Devolução registrada.");
    await carregarItens();
  } catch (erro) {
    avisar(erro.message, true);
  }
}

async function excluirItem(id) {
  if (!confirm("Deseja realmente excluir este item?")) return;
  try {
    await requisicao(`${API}/itens/${id}`, { method: "DELETE" });
    avisar("Item excluído.");
    await carregarItens();
  } catch (erro) {
    avisar(erro.message, true);
  }
}

document.querySelector("#abrir-formulario").addEventListener("click", abrirFormulario);
document.querySelector("#cancelar-formulario").addEventListener("click", () => formularioArea.classList.add("oculto"));
document.querySelector("#filtro-status").addEventListener("change", carregarItens);
document.querySelector("#filtro-categoria").addEventListener("change", carregarItens);

async function iniciar() {
  try {
    await carregarOpcoes();
    await carregarItens();
  } catch (erro) {
    avisar(`Não foi possível carregar os dados. Confira o banco e as tabelas: ${erro.message}`, true);
  }
}
iniciar();
