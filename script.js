// --- 1. SELEÇÃO DE ELEMENTOS GERAIS ---
const formSolicitacao = document.getElementById('form-solicitacao');
const cardsContainer = document.getElementById('dashboard-cards');
const ativosCount = document.getElementById('ativos-count');
const disponiveisCount = document.getElementById('disponiveis-count');
const equipamentoSelect = document.getElementById('equipamento-select');
const listaInventario = document.getElementById('lista-inventario');

// --- 2. ELEMENTOS DE NAVEGAÇÃO E AUTENTICAÇÃO ---
const telaLogin = document.getElementById('tela-login');
const telaCadastro = document.getElementById('tela-cadastro');
const telaHome = document.getElementById('tela-home');
const telaInventario = document.getElementById('tela-inventario');

const formLogin = document.getElementById('form-login');
const formCadastro = document.getElementById('form-cadastro');
const linkIrCadastro = document.getElementById('link-ir-cadastro');
const linkIrLogin = document.getElementById('link-ir-login');
const btnSair = document.getElementById('btn-sair');
const infoUsuario = document.getElementById('info-usuario');
const nomeUsuarioLogado = document.getElementById('nome-usuario-logado');

const btnIrInventario = document.getElementById('btn-ir-inventario');
const btnVoltarHome = document.getElementById('btn-voltar-home');

// --- 3. DADOS DO LOCAL STORAGE ---
let usuarios = JSON.parse(localStorage.getItem('usuariosLab')) || [];
let usuarioAtual = JSON.parse(localStorage.getItem('usuarioAtualLab')) || null;

const inventarioBase = [
    { id: 1, nome: 'Kit Arduino Avançado', categoria: 'Microcontrolador' },
    { id: 2, nome: 'Raspberry Pi 4', categoria: 'Microcontrolador' },
    { id: 3, nome: 'Sensor Ultrassónico', categoria: 'Sensor' },
    { id: 4, nome: 'Óculos VR Quest 2', categoria: 'Realidade Virtual' },
    { id: 5, nome: 'Osciloscópio Digital', categoria: 'Medição' }
];

let solicitacoes = JSON.parse(localStorage.getItem('solicitacoesLab')) || [];
let inventario = JSON.parse(localStorage.getItem('inventarioLab')) || inventarioBase;

// --- 4. LÓGICA DE AUTENTICAÇÃO ---

// Alternar entre Login e Cadastro
linkIrCadastro.addEventListener('click', (e) => {
    e.preventDefault();
    telaLogin.classList.add('hidden');
    telaCadastro.classList.remove('hidden');
});

linkIrLogin.addEventListener('click', (e) => {
    e.preventDefault();
    telaCadastro.classList.add('hidden');
    telaLogin.classList.remove('hidden');
});

// Registrar novo usuário
formCadastro.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('cad-nome').value;
    const matricula = document.getElementById('cad-matricula').value;
    const senha = document.getElementById('cad-senha').value;

    // Verifica se a matrícula já existe
    if (usuarios.some(u => u.matricula === matricula)) {
        alert('Matrícula já cadastrada!');
        return;
    }

    usuarios.push({ nome, matricula, senha });
    localStorage.setItem('usuariosLab', JSON.stringify(usuarios));
    alert('Cadastro realizado com sucesso! Faça o login.');
    
    formCadastro.reset();
    telaCadastro.classList.add('hidden');
    telaLogin.classList.remove('hidden');
});

// Fazer Login
formLogin.addEventListener('submit', (e) => {
    e.preventDefault();
    const matricula = document.getElementById('login-matricula').value;
    const senha = document.getElementById('login-senha').value;

    const user = usuarios.find(u => u.matricula === matricula && u.senha === senha);

    if (user) {
        usuarioAtual = user;
        localStorage.setItem('usuarioAtualLab', JSON.stringify(usuarioAtual));
        formLogin.reset();
        iniciarSessao();
    } else {
        alert('Matrícula ou senha incorretos!');
    }
});

// Fazer Logout
btnSair.addEventListener('click', () => {
    usuarioAtual = null;
    localStorage.removeItem('usuarioAtualLab');
    
    // Esconder tudo e mostrar login
    telaHome.classList.add('hidden');
    telaInventario.classList.add('hidden');
    infoUsuario.classList.add('hidden');
    telaLogin.classList.remove('hidden');
});

// Verifica estado inicial da sessão
function verificarSessao() {
    if (usuarioAtual) {
        iniciarSessao();
    } else {
        telaLogin.classList.remove('hidden');
        telaHome.classList.add('hidden');
    }
}

function iniciarSessao() {
    telaLogin.classList.add('hidden');
    telaCadastro.classList.add('hidden');
    telaHome.classList.remove('hidden');
    
    infoUsuario.classList.remove('hidden');
    nomeUsuarioLogado.innerText = usuarioAtual.nome;
    
    atualizarEstado(); // Carrega os dados da dashboard
}

// --- 5. NAVEGAÇÃO DA DASHBOARD ---
btnIrInventario.addEventListener('click', () => {
    telaHome.classList.add('hidden');
    telaInventario.classList.remove('hidden');
});

btnVoltarHome.addEventListener('click', () => {
    telaInventario.classList.add('hidden');
    telaHome.classList.remove('hidden');
});

// --- 6. LÓGICA DO SISTEMA (Inventário e Cartões) ---
function atualizarEstado() {
    localStorage.setItem('solicitacoesLab', JSON.stringify(solicitacoes));
    localStorage.setItem('inventarioLab', JSON.stringify(inventario));
    renderizarInventario();
    renderizarCards();
}

function renderizarInventario() {
    listaInventario.innerHTML = '';
    equipamentoSelect.innerHTML = '<option value="">Selecione um Equipamento Disponível</option>';

    inventario.forEach(item => {
        const emUso = solicitacoes.some(req => req.equipamentoId === item.id);
        
        const divItem = document.createElement('div');
        divItem.className = `inventario-item ${emUso ? 'indisponivel' : 'disponivel'}`;
        divItem.innerHTML = `
            <strong>${item.nome}</strong><br>
            <small>${item.categoria}</small><br>
            <span class="badge">${emUso ? 'Em Uso' : 'Disponível'}</span>
        `;
        listaInventario.appendChild(divItem);

        if (!emUso) {
            const option = document.createElement('option');
            option.value = item.id;
            option.textContent = `${item.nome} (${item.categoria})`;
            equipamentoSelect.appendChild(option);
        }
    });
}

formSolicitacao.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const equipamentoId = parseInt(equipamentoSelect.value);
    const equipamentoEscolhido = inventario.find(item => item.id === equipamentoId);
    
    if (!equipamentoEscolhido) return;

    const novaSolicitacao = {
        id: Date.now(),
        aluno: usuarioAtual.nome, // <-- Pega automaticamente do usuário logado!
        equipamentoId: equipamentoEscolhido.id,
        nomeEquipamento: equipamentoEscolhido.nome,
        categoria: equipamentoEscolhido.categoria,
        tempoRestante: 60,
        status: 'Ativo'
    };
    
    solicitacoes.push(novaSolicitacao);
    atualizarEstado();
});

function renderizarCards() {
    cardsContainer.innerHTML = '';
    let ativos = 0;

    solicitacoes.forEach(req => {
        ativos++;
        
        const tempoTotal = 60; 
        const tempoPassado = tempoTotal - req.tempoRestante; 
        const porcentagem = Math.min((tempoPassado / tempoTotal) * 100, 100); 

        let corBarra = '#2ecc71'; 
        if (porcentagem >= 50 && porcentagem < 85) corBarra = '#f1c40f'; 
        else if (porcentagem >= 85) corBarra = '#e74c3c'; 

        const card = document.createElement('div');
        card.className = `card ${req.tempoRestante <= 0 ? 'atraso-critico' : ''}`;
        
        card.innerHTML = `
            <h3>${req.nomeEquipamento}</h3>
            <p><strong>Investigador:</strong> ${req.aluno}</p>
            <p class="tempo">Tempo Restante: ${req.tempoRestante}s</p>
            <div class="barra-progresso-container">
                <div class="barra-progresso-fill" style="width: ${porcentagem}%; background-color: ${corBarra};"></div>
            </div>
            <button onclick="devolverEquipamento(${req.id})">Registar Devolução</button>
        `;
        cardsContainer.appendChild(card);
    });
    
    ativosCount.innerText = ativos;
    disponiveisCount.innerText = inventario.length - ativos;
}

window.devolverEquipamento = function(id) {
    solicitacoes = solicitacoes.filter(req => req.id !== id);
    atualizarEstado();
}

setInterval(() => {
    let houveAlteracao = false;
    solicitacoes.forEach(req => {
        if (req.tempoRestante > 0) {
            req.tempoRestante--;
            houveAlteracao = true;
        }
    });
    if (houveAlteracao && usuarioAtual) {
        atualizarEstado();
    }
}, 1000);

// Inicia o fluxo verificando se alguém já está logado
verificarSessao();