let amigos = [];

  // Função para adicionar nome
  function adicionarAmigo() {
    const input = document.querySelector("input"); // pega o campo de texto
    const nome = input.value.trim();

    if (nome === "") {
      alert("Digite um nome válido!");
      return;
    }

    amigos.push(nome); // adiciona ao array
    input.value = ""; // limpa o campo
    exibirLista();
  }

  // Mostra a lista de nomes na tela
  function exibirLista() {
    let lista = document.getElementById("listaAmigos");

    if (!lista) {
      // se não existir, cria uma UL
      lista = document.createElement("ul");
      lista.id = "listaAmigos";
      document.querySelector("body").appendChild(lista);
    }

    lista.innerHTML = ""; // limpa antes de recriar

    amigos.forEach((nome) => {
      const li = document.createElement("li");
      li.textContent = nome;
      lista.appendChild(li);
    });
  }

  // Função para sortear um amigo
  function sortearAmigo() {
    if (amigos.length === 0) {
      alert("Adicione ao menos um nome antes de sortear!");
      return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const sorteado = amigos[indice];

    let resultado = document.getElementById("resultado");
    if (!resultado) {
      resultado = document.createElement("p");
      resultado.id = "resultado";
      document.querySelector("body").appendChild(resultado);
    }

    resultado.textContent = ` O amigo secreto sorteado é: ${sorteado}`;
  }