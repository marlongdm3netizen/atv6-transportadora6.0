// COMPRA DE PRODUTOS

function comprar(produto) {

  localStorage.setItem(
    "produtoSelecionado",
    produto
  );

  window.location.href =
    "compra.html";
}

// CARREGA PRODUTO

const campoProduto =
  document.getElementById("produto");

if (campoProduto) {

  campoProduto.value =
    localStorage.getItem("produtoSelecionado") || "";
}

// FORMULÁRIO

const form =
  document.getElementById("formCompra");

if (form) {

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    const nome =
      document.getElementById("nome");

    const email =
      document.getElementById("email");

    const senha =
      document.getElementById("senha");

    const telefone =
      document.getElementById("telefone");

    const endereco =
      document.getElementById("endereco");

    const produto =
      document.getElementById("produto");

    const mensagem =
      document.getElementById("mensagem");

    mensagem.innerHTML = "";

    if (nome.value.trim() === "") {

      mensagem.innerHTML =
        '<p class="mensagem-erro">Campo Nome é obrigatório.</p>';

      return;
    }

    if (email.value.trim() === "") {

      mensagem.innerHTML =
        '<p class="mensagem-erro">Campo E-mail é obrigatório.</p>';

      return;
    }

    if (senha.value.trim() === "") {

      mensagem.innerHTML =
        '<p class="mensagem-erro">Campo Senha é obrigatório.</p>';

      return;
    }

    if (telefone.value.trim() === "") {

      mensagem.innerHTML =
        '<p class="mensagem-erro">Campo Telefone é obrigatório.</p>';

      return;
    }

    if (endereco.value.trim() === "") {

      mensagem.innerHTML =
        '<p class="mensagem-erro">Campo Endereço é obrigatório.</p>';

      return;
    }

    const pedido = {

      nome: nome.value,
      email: email.value,
      senha: senha.value,
      telefone: telefone.value,
      endereco: endereco.value,
      produto: produto.value,
      status: "Pendente"

    };

    let pedidos =
      JSON.parse(
        localStorage.getItem("pedidos")
      ) || [];

    pedidos.push(pedido);

    localStorage.setItem(
      "pedidos",
      JSON.stringify(pedidos)
    );

    mensagem.innerHTML =
      '<p class="mensagem-sucesso">Pedido realizado com sucesso!</p>';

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

    if (pedido.status === "Em rota")
      rota++;

    if (pedido.status === "Pendente")
      pendente++;

    if (pedido.status === "Entregue")
      entregue++;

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

// LISTA PEDIDOS CLIENTE

function carregarPedidosCliente() {

  const lista =
    document.getElementById(
      "listaPedidosCliente"
    );

  if (!lista) return;

  const pedidos =
    JSON.parse(
      localStorage.getItem("pedidos")
    ) || [];

  lista.innerHTML = "";

  pedidos.forEach((pedido, index) => {

    lista.innerHTML += `

      <div class="card mt-3 p-3">

        <h5>${pedido.produto}</h5>

        <p><strong>Cliente:</strong> ${pedido.nome}</p>

        <p><strong>Status:</strong> ${pedido.status}</p>

        <button
          class="btn btn-danger"
          onclick="excluirPedidoCliente(${index})">

          Excluir Pedido

        </button>

      </div>

    `;

  });

}

function excluirPedidoCliente(index) {

  if (confirm("Deseja excluir este pedido?")) {

    let pedidos =
      JSON.parse(
        localStorage.getItem("pedidos")
      ) || [];

    pedidos.splice(index, 1);

    localStorage.setItem(
      "pedidos",
      JSON.stringify(pedidos)
    );

    carregarPedidosCliente();

    atualizarDashboard();
  }

}

carregarPedidosCliente();

// PESQUISA

function filtrarProdutos() {

  const pesquisa =
    document
      .getElementById("pesquisa")
      .value
      .toLowerCase();

  const produtos =
    document.querySelectorAll(".produto");

  produtos.forEach(produto => {

    const nomeProduto =
      produto.innerText.toLowerCase();

    if (nomeProduto.includes(pesquisa)) {

      produto.style.display = "block";

    } else {

      produto.style.display = "none";

    }

  });

}