console.log("\n=== TF Aula 04 - Funções e Inversão de Controle ===")

// ==============================
// 1) Uso básico de função
// ==============================

console.log("\n1) Função básica")

function saudacao(nome) {
    console.log("Olá " + nome)
}

saudacao("Nicolas") // Olá Nicolas


// ==============================
// 2) Função como valor em constante
// ==============================

console.log("\n2) Função em constante")

const soma = function(a, b) {
    return a + b
}

console.log("Resultado da soma:", soma(5, 3)) // 8


// ==============================
// 3) Função dentro de objeto (método)
// ==============================

console.log("\n3) Função como método de objeto")

const pessoa = {
    nome: "Carlos",
    falar: function() {
        console.log("Meu nome é " + this.nome)
    }
}

pessoa.falar() // Meu nome é Carlos


// ==============================
// 4) Exemplo de callback
// ==============================

console.log("\n4) Exemplo de callback")

function executarCallback(callback) {
    console.log("Executando função...")
    callback()
}

executarCallback(function() {
    console.log("Callback executado!")
})

console.log("\n=== Fim do exercício ===")