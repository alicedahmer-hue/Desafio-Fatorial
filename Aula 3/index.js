let num, fatorial, i;

let resposta = prompt ("Digite um número para ser fatorado:");

num = parseInt(resposta);

fatorial = 1;

for (i = 1; i <= num; i++) {
    fatorial *= i;
}

alert("O fatorial de " + num + " é: " + fatorial);