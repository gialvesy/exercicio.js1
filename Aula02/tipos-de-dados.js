// TIPOS DE DADOS
// No JavaScript, tudo o que armazenamos em variáveis tem um tipo. Esses tipos definem o que podemos fazer com os valores.

// ### PRINCIPAIS TIPOS DE DADOS:

// - **String** (textos)
// - **Number** (números)
// - **Booleans** (verdadeiro ou falso)
// - **Object** (objetos, que agrupam informações)
// - **Array** (listas de valores)
// - **Null** (valor vazio)
// - **Underfined** (quando algo não foi definido)

// String
// Sempre é escrita entre aspas ("" ou '')
let nome = "Giovanna"
let mensagem = "Olá Mundo"

console.log(nome);
console.log(mensagem);

// O typeof serve para **descobrir o tipo de um valor ou variáel**
console.log(typeof nome);

// Podemos usar + para juntar strings!
let saudacao = "Olá, " + nome + "!";
console.log (saudacao);

// Crie uma variável chamada cidade e armazene o nomde de uma cidade.
// Depois, exiba no console: "Eu moro em [cidade]."
let cidade = "Guarulhos"
console.log ("Eu moro em " + cidade + ".");

// Template String
// Shift + tecla do lado do "P"
console.log (`Eu moro em ${cidade}.`);

// - **Number** (números)
// No JavaScript, números podem ser inteiros ou decimais.
let idade = 17;
let altura = 1.75;

console.log(idade);
console.log(altura);
console.log(typeof altura);

let soma = 10 + 5;
console.log (soma);

// - Crie uma variável chamada ` anoAtual´ e outra chamada `anoNascimento`.
// - Calcule e exiba a idade no console.

let anoAtual = 2026;
let anoNascimento = 2009;

console.log (anoAtual);
console.log (anoNascimento);

let subtracao = 2026 - 2009;
console.log (subtracao);

//########################################
// Camel Case --- Mais Famosa
// Primeira palavra minúscula
// Palavras seguintes começam com maiúscula
let idadeUsuario = 0

// PascalCase
// Todas as palavras começam com a letra maiúscula
// Usada para classes, construtores, e componentes
// class UsuarioSistema {
// constructor (nome, idade) {
// this.nome = nome;
// }
//}

// Snake Case
// Palavras separadas por underscore
// Tudo minúsculo 
// MUITO comum no python, banco de dados e APIs
let nome_completo_casado

// Kebab-case
// Palavras separadas por hífen -
// !!!! NÃO FUNCIONA COMO NOME DE VARIÁVEL EM JAVASCRIPT
 // <divclass="menu-principal"></div> 
//########################################

// **Boolean** (Verdadeiro ou Falso)
// Um Boolean pode ter apenas dois valores: true (verdadeiro) ou false (falso)
let maiorDeIdade = true;
let menorDeIdade = false;

console.log(maiorDeIdade);
console.log(menorDeIdade);

// Muito utilizado para fazer comparações
let idade2 = 20;
let podeDirigir = idade2 >= 18;
console.log(podeDirigir);

// Objeto
// Um objeto agrupa váias informações dentro de uma mesma variável, usando chave e valor.
let pessoa = {
    nome: "Giovanna",
    idade: 17,
    cidade: "Mogi das Cruzes"
};
console.log(pessoa.nome);
console.log(pessoa.idade);

// - Crie um objeto chamado `carro` com as propriedades: `marca`,`modelo´,´ano`.
// - Exiba cada propriedade no console.
let carro = {
    marca: "Fiat",
    ano: 2025,
    modelo: "Argo"
};
console.log(carro.marca);
console.log(carro.ano);
console.log(carro.modelo);
console.log ("A marca do seu carro é " + carro.marca);
console.log ("Seu carro é do ano:  " + carro.ano);
console.log ("O modelo do seu carro é " + carro.modelo);


