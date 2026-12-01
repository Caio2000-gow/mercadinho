let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let codigoAlteracao = "";

const formulario = document.getElementById("formulario");
const codigo = document.getElementById("codigo");
const nome = document.getElementById("nome");
const descricao = document.getElementById("descricao");
const preco = document.getElementById("preco");
const foto = document.getElementById("foto");
const imagemPreview = document.getElementById("imagemPreview");

function gerarCodigo() {
    let codigoNovo = "";
    let caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let repetido = true;

    while (repetido) {
        codigoNovo = "";
        for (let i = 0; i < 4; i++) {
            codigoNovo += caracteres[Math.floor(Math.random() * caracteres.length)];
        }
        repetido = false;
        for (let i = 0; i < produtos.length; i++) {
            if (produtos[i].codigo == codigoNovo) {
                repetido = true;
            }
        }
    }
    return codigoNovo;
}

function salvarProdutos() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function mostrarImagem() {
    if (foto.value.trim() == "") {
        imagemPreview.style.display = "none";
        document.getElementById("avisoImagem").style.display = "block";
    } else {
        imagemPreview.src = "imagens/" + foto.value.trim() + ".jpg";
        imagemPreview.style.display = "block";
        document.getElementById("avisoImagem").style.display = "none";

        imagemPreview.onerror = function () {
            imagemPreview.style.display = "none";
            document.getElementById("avisoImagem").textContent = "Imagem não encontrada.";
            document.getElementById("avisoImagem").style.display = "block";
        };
    }
}

foto.addEventListener("input", mostrarImagem);

function novoProduto() {
    formulario.reset();
    codigoAlteracao = "";
    codigo.value = gerarCodigo();
    codigo.disabled = false;
    document.getElementById("titulo").textContent = "Cadastrar produto";
    document.getElementById("salvar").textContent = "Cadastrar produto";
    imagemPreview.style.display = "none";
    document.getElementById("avisoImagem").style.display = "block";
    document.getElementById("cadastro").style.display = "block";
}

function cancelar() {
    formulario.reset();
    codigoAlteracao = "";
    document.getElementById("cadastro").style.display = "none";
    imagemPreview.style.display = "none";
}

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    if (nome.value.trim() == "" || descricao.value.trim() == "" ||
        preco.value == "" || foto.value.trim() == "") {
        alert("Preencha todos os campos.");
        return;
    }
    if (nome.value.trim().length < 5) {
        alert("O nome precisa ter pelo menos 5 caracteres.");
        return;
    }
    if (isNaN(preco.value) || Number(preco.value) <= 0) {
        alert("Digite um preço válido.");
        return;
    }
    if (foto.value.trim().length > 10) {
        alert("O nome da imagem pode ter no máximo 10 caracteres.");
        return;
    }

    let produto = {
        codigo: codigo.value,
        nome: nome.value.trim(),
        descricao: descricao.value.trim(),
        preco: Number(preco.value),
        foto: foto.value.trim()
    };
    if (codigoAlteracao == "") {
        produtos.push(produto);
        alert("Produto cadastrado!");
    } else {
        for (let i = 0; i < produtos.length; i++) {
            if (produtos[i].codigo == codigoAlteracao) {
                produtos[i] = produto;
            }
        }
        alert("Produto alterado!");
    }

    salvarProdutos();
    cancelar();
    listarProdutos();
});

function listarProdutos() {
    let tabela = document.getElementById("lista");
    tabela.innerHTML = "";

    for (let i = 0; i < produtos.length; i++) {
        tabela.innerHTML += `
            <tr>
                <td><img class="foto-produto" src="imagens/${produtos[i].foto}.jpg"
                    onerror="this.style.display='none'"></td>
                <td>${produtos[i].codigo}</td>
                <td>${produtos[i].nome}</td>
                <td>${produtos[i].descricao}</td>
                <td>R$ ${produtos[i].preco.toFixed(2).replace(".", ",")}</td>
                <td>
                    <button class="editar" onclick="editarProduto('${produtos[i].codigo}')">Editar</button>
                    <button class="excluir" onclick="excluirProduto('${produtos[i].codigo}')">Excluir</button>
                </td>
            </tr>
        `;
    }
    document.getElementById("total").textContent = produtos.length;
    document.getElementById("vazio").style.display =
        produtos.length == 0 ? "block" : "none";
}

function editarProduto(codigoEscolhido) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].codigo == codigoEscolhido) {
            codigoAlteracao = produtos[i].codigo;
            codigo.value = produtos[i].codigo;
            codigo.disabled = true;
            nome.value = produtos[i].nome;
            descricao.value = produtos[i].descricao;
            preco.value = produtos[i].preco;
            foto.value = produtos[i].foto;

            document.getElementById("titulo").textContent = "Alterar produto";
            document.getElementById("salvar").textContent = "Salvar alterações";
            document.getElementById("cadastro").style.display = "block";
            mostrarImagem();
        }
    }
}

function excluirProduto(codigoEscolhido) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].codigo == codigoEscolhido) {
            let confirmar = confirm("Deseja excluir " + produtos[i].nome + "?");
            if (confirmar) {
                produtos.splice(i, 1);
                salvarProdutos();
                listarProdutos();
            }
            break;
        }
    }
}

document.getElementById("cadastro").style.display = "none";
listarProdutos();
