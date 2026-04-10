//nossa array é filmes
let filmes =[];
//Cadastro 
document.getElementById("btnCadastrar").addEventListener("click", cadastrarFilme);

//Filtros
document.getElementById("btnFiltrarClassificacao").addEventListener("click", filtrarClassificacao);

document.getElementById("btnFiltrarAno").addEventListener("click", filtrarAno)

function cadastrarFilme(){
    let titulo = document.getElementById("titulo").value;
    let ano = document.getElementById("ano").value;
    let classificacao = document.getElementById("classificacao").value;

//Validação
if(titulo === "" || ano === "" || classificacao === ""){
    alert("Preencha todos os campos!!!");
    return;
}
//membro de uma estrutura que se chama filme
//chave:valor
let filme = {
    titulo:titulo,
    ano:Number(ano),
    classificacao:classificacao
};
//push adiciona dados na minha array,nesse caso, os filmes cadastrados
filmes.push(filme);
limparCampos();
exibirFilmes(filmes);
}
// f é uma variável que vai fazer a leitura da estrutura do let filme
function exibirFilmes(lista){
let texto = lista.map(f=> 
    `${f.titulo}(${f.ano}) - Classificação: ${f.classificacao}`
).join("<br>");
document.getElementById("listaFilmes").innerHTML = texto;
}

function filtrarClassificacao(){
    let filtro = document.getElementById("filtroClassificacao").value;
    let resultado = filmes.filter(f=>f.classificacao === filtro);
    exibirFilmes(resultado);
}

function filtrarAno(){
    let filtro = Number(document.getElementById("filtroAno").value);
    let resultado = filmes.filter(f=>f.ano == filtro);
    exibirFilmes(resultado);
}

function limparCampos(){
document.getElementById("titulo").value= "";
document.getElementById("ano").value= "";
document.getElementById("classificacao").value= "";
}

//document -> o q faz?
//Ele é um objeto que representa toda a página carregada no navegador. 
//Serve para acessar, criar ou modificar qualquer elemento (tags, textos, cores) da sua página via código.

//getElementById -> o q faz?
//É um método do objeto document usado para encontrar um elemento específico no HTML através do id
//Retorna o elemento com o mesmo ID

// diferencie == e ===
// == compara o valor
//=== agrega o valor

// join -> o q faz?
//método usado em Arrays (listas) para transformar todos os itens em uma única String (texto).

// filter -> o q faz?
//erve para filtrar elementos de um Array

 