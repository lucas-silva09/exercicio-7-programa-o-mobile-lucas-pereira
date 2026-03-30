const perguntas = [
    { p: "Qual é a capital da França?", ops: ["Londres", "Paris", "Berlim", "Madrid"], res: 1 },
    { p: "Quanto é 5 + 5?", ops: ["10", "15", "8", "20"], res: 0 },
    { p: "Qual cor resulta de azul + amarelo?", ops: ["Roxo", "Laranja", "Verde", "Preto"], res: 2 }
];

let indiceAtual = 0;
let score = 0;

const elPergunta = document.getElementById('pergunta');
const elOpcoes = document.getElementById('opcoes');
const elProgresso = document.getElementById('progresso');
const btnNext = document.getElementById('next-btn');

function carregarPergunta() {
    const data = perguntas[indiceAtual];
    elPergunta.innerText = data.p;
    elProgresso.innerText = `Pergunta ${indiceAtual + 1} de ${perguntas.length}`;
    elOpcoes.innerHTML = '';
    btnNext.style.display = 'none';

    data.ops.forEach((texto, i) => {
        const btn = document.createElement('button');
        btn.innerText = texto;
        btn.classList.add('opcao');
        btn.onclick = () => verificarResposta(i, btn);
        elOpcoes.appendChild(btn);
    });
}

function verificarResposta(escolha, botao) {
    const correta = perguntas[indiceAtual].res;
    const todosBotoes = document.querySelectorAll('.opcao');
    
    // Desabilita todos para evitar múltiplos cliques
    todosBotoes.forEach(b => b.disabled = true);

    if (escolha === correta) {
        botao.classList.add('correta');
        score++;
    } else {
        botao.classList.add('errada');
        todosBotoes[correta].classList.add('correta'); // Mostra a certa
    }
    btnNext.style.display = 'block';
}

btnNext.onclick = () => {
    indiceAtual++;
    if (indiceAtual < perguntas.length) {
        carregarPergunta();
    } else {
        elOpcoes.innerHTML = `<h3>Fim! Você acertou ${score} de ${perguntas.length}</h3>`;
        elPergunta.innerText = "Resultado Final";
        btnNext.style.display = 'none';
    }
};

carregarPergunta();
