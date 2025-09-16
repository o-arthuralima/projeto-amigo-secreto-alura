let participantes = [];
let pares = {};
let revelados = new Set(); // armazena quem já viu seu sorteio

function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (!nome) {
        alert("Digite um nome válido.");
        return;
    }

    if (participantes.includes(nome)) {
        alert("Esse nome já foi adicionado.");
        return;
    }

    participantes.push(nome);
    input.value = "";
    atualizarLista();
}

document.getElementById("amigo").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        adicionarAmigo();
    }
});

function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    participantes.forEach(nome => {
        const li = document.createElement("li");
        li.textContent = nome;
        li.title = "Clique para remover";
        li.style.cursor = "pointer";
        li.addEventListener("click", () => removerAmigo(nome));
        lista.appendChild(li);
    });
}

function removerAmigo(nome) {
    participantes = participantes.filter(p => p !== nome);
    atualizarLista();
}

function sortearAmigo() {
    if (participantes.length < 2) {
        alert("Adicione pelo menos 2 participantes para realizar o sorteio.");
        return;
    }

    let sorteados = embaralhar([...participantes]);

    while (participantes.some((p, i) => p === sorteados[i])) {
        sorteados = embaralhar([...participantes]);
    }

    pares = {};
    participantes.forEach((p, i) => {
        pares[p] = sorteados[i];
    });

    revelados.clear();
    mostrarInterfacePrivada();
}

function mostrarInterfacePrivada() {
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    const titulo = document.createElement("h3");
    titulo.textContent = "Escolha seu nome para ver quem você tirou:";
    resultado.appendChild(titulo);

    participantes.forEach(nome => {
        const btn = document.createElement("button");
        btn.textContent = nome;
        btn.style.margin = "5px";
        btn.addEventListener("click", () => revelarAmigo(nome));
        resultado.appendChild(btn);
    });
}

function revelarAmigo(nome) {
    if (revelados.has(nome)) {
        alert(`${nome}, você já viu seu amigo secreto.`);
        return;
    }

    alert(`${nome}, seu amigo secreto é: ${pares[nome]}`);
    revelados.add(nome);


    if (revelados.size === participantes.length) {
        alert("Todos já revelaram seus amigos secretos. Sorteio encerrado!");
        document.getElementById("resultado").innerHTML = "";
    }
}

function embaralhar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
