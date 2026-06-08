// COMPRA DE PRODUTOS
function comprar(produto) {

  localStorage.setItem(
    "produtoSelecionado",
    produto
  );

  window.location.href =
    "compra.html";
}

// CARREGA PRODUTO NA COMPRA
const campoProduto =
  document.getElementById("produto");

if (campoProduto) {

  campoProduto.value =
    localStorage.getItem("produtoSelecionado") || "";
}

// FORMULÁRIO DE COMPRA
const form =
  document.getElementById("formCompra");

if (form) {

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    const nome =
      document.getElementById("nome");

    const telefone =
      document.getElementById("telefone");

    const endereco =
      document.getElementById("endereco");

    const produto =
      document.getElementById("produto");

    const mensagem =
      document.getElementById("mensagem");

    // Limpa estilos anteriores
    nome.classList.remove(
      "campo-erro",
      "campo-sucesso"
    );

    telefone.classList.remove(
      "campo-erro",
      "campo-sucesso"
    );

    endereco.classList.remove(
      "campo-erro",
      "campo-sucesso"
    );

    mensagem.innerHTML = "";


    // VALIDAÇÃO NOME

    if (nome.value.trim() === "") {

      nome.classList.add(
        "campo-erro"
      );

      mensagem.innerHTML =
        '<p class="mensagem-erro">Campo Nome é obrigatório.</p>';

      nome.focus();

      return;
    }


    // VALIDAÇÃO TELEFONE

    if (telefone.value.trim() === "") {

      telefone.classList.add(
        "campo-erro"
      );

      mensagem.innerHTML =
        '<p class="mensagem-erro">Campo Telefone é obrigatório.</p>';

      telefone.focus();

      return;
    }


  
    // VALIDAÇÃO ENDEREÇO
  

    if (endereco.value.trim() === "") {

      endereco.classList.add(
        "campo-erro"
      );

      mensagem.innerHTML =
        '<p class="mensagem-erro">Campo Endereço é obrigatório.</p>';

      endereco.focus();

      return;
    }

  
    // CAMPOS VÁLIDOS

    nome.classList.add(
      "campo-sucesso"
    );

    telefone.classList.add(
      "campo-sucesso"
    );

    endereco.classList.add(
      "campo-sucesso"
    );


    // OBJETO PEDIDO

    const pedido = {

      nome: nome.value,

      telefone: telefone.value,

      endereco: endereco.value,

      produto: produto.value,

      status: "Pendente"
    };


    // SALVA PEDIDO

    let pedidos =
      JSON.parse(
        localStorage.getItem("pedidos")
      ) || [];

    pedidos.push(pedido);

    localStorage.setItem(
      "pedidos",
      JSON.stringify(pedidos)
    );

  
    // MENSAGEM DE SUCESSO

    mensagem.innerHTML =
      '<p class="mensagem-sucesso">Pedido realizado com sucesso!</p>';


    // REDIRECIONA
  
    setTimeout(() => {

      window.location.href =
        "index.html";

    }, 1500);

  });

}

// DASHBOARD
function atualizarDashboard() {

  const pedidos =
    JSON.parse(
      localStorage.getItem("pedidos")
    ) || [];

  let rota = 0;
  let pendente = 0;
  let entregue = 0;

  pedidos.forEach(pedido => {

    if (pedido.status === "Em rota") {

      rota++;
    }

    if (pedido.status === "Pendente") {

      pendente++;
    }

    if (pedido.status === "Entregue") {

      entregue++;
    }

  });

  if (document.getElementById("rota")) {

    document.getElementById("rota").innerText =
      rota;

    document.getElementById("pendente").innerText =
      pendente;

    document.getElementById("entregue").innerText =
      entregue;

  }

}

atualizarDashboard();

// PESQUISA DE PRODUTOS
function filtrarProdutos() {

  const pesquisa =
    document.getElementById("pesquisa")
      .value
      .toLowerCase();

  const produtos =
    document.querySelectorAll(".produto");

  produtos.forEach(produto => {

    const nomeProduto =
      produto.innerText.toLowerCase();

    if (
      nomeProduto.includes(pesquisa)
    ) {

      produto.style.display =
        "block";

    } else {

      produto.style.display =
        "none";

    }

  });

}