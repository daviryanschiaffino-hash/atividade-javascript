// Criar variável para armazenar o nome do aluno
let nomeAluno = prompt("Digite o nome do aluno:");

// Criar variáveis para armazenar as notas
let nota1 = Number(prompt("Digite a nota da primeira avaliação:"));
let nota2 = Number(prompt("Digite a nota da segunda avaliação:"));

// Constante com a média mínima para aprovação
const MEDIA_MINIMA = 7;

// Calcular a média
let media = (nota1 + nota2) / 2;

// Verificar a situação do aluno
let situacao;
let notaRecuperacao = null;

if (media >= MEDIA_MINIMA) {

    situacao = "APROVADO";

} else if (media >= 5 && media < 7) {

    situacao = "RECUPERAÇÃO";

    // Solicitar nota da recuperação
    notaRecuperacao = Number(prompt("Digite a nota da recuperação:"));

    if (notaRecuperacao < 5) {
        situacao = "REPROVADO";
    } else {
        situacao = "APROVADO";
    }

} else {

    situacao = "REPROVADO";
}

// Mostrar os dados no console
console.log("===== SITUAÇÃO ACADÊMICA =====");
console.log("Nome do aluno:", nomeAluno);
console.log("Nota 1:", nota1);
console.log("Nota 2:", nota2);
console.log("Média:", media);

if (notaRecuperacao !== null) {
    console.log("Nota de Recuperação:", notaRecuperacao);
}

console.log("Situação do Aluno:", situacao);