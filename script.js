// Selecionar plano diretamente pelos cards e rolar até o cadastro
function selecionarPlano(nomePlano) {
    const selectPlano = document.getElementById('plano-escolhido');
    selectPlano.value = nomePlano;
    document.getElementById('cadastro').scrollIntoView({ behavior: 'smooth' });
}

// Calculadora de IMC
function calcularIMC() {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultado = document.getElementById('resultado-imc');

    if (!peso || !altura || altura <= 0) {
        resultado.textContent = "Por favor, preencha peso e altura corretamente.";
        return;
    }

    const imc = (peso / (altura * altura)).toFixed(2);
    let classificacao = "";

    if (imc < 18.5) classificacao = "Abaixo do peso";
    else if (imc < 25) classificacao = "Peso normal";
    else if (imc < 30) classificacao = "Sobrepeso";
    else classificacao = "Obesidade";

    resultado.textContent = `Seu IMC é ${imc} (${classificacao})`;
}

// Sistema de Matrícula de Alunos (salva no navegador via localStorage)
const formMatricula = document.getElementById('form-matricula');
const listaAlunos = document.getElementById('alunos-cadastrados');
const contadorAlunos = document.getElementById('contador-alunos');

let alunos = JSON.parse(localStorage.getItem('ironForceAlunos')) || [];

function atualizarLista() {
    listaAlunos.innerHTML = "";
    contadorAlunos.textContent = alunos.length;

    alunos.forEach((aluno, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div>
                <strong>${aluno.nome}</strong><br>
                <small>${aluno.plano} • ${aluno.email}</small>
            </div>
            <button class="btn-remover" onclick="removerAluno(${index})">X</button>
        `;
        listaAlunos.appendChild(li);
    });

    localStorage.setItem('ironForceAlunos', JSON.stringify(alunos));
}

formMatricula.addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const plano = document.getElementById('plano-escolhido').value;

    alunos.push({ nome, email, plano });
    atualizarLista();
    formMatricula.reset();
});

function removerAluno(index) {
    alunos.splice(index, 1);
    atualizarLista();
}

// Carregar alunos salvos ao abrir a página
atualizarLista();