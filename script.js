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
    // Equipamentos originais
    { id: 1, nome: 'Kit Arduino Avançado', categoria: 'Microcontrolador' },
    { id: 2, nome: 'Raspberry Pi 4', categoria: 'Microcontrolador' },
    { id: 3, nome: 'Sensor Ultrassónico', categoria: 'Sensor' },
    { id: 4, nome: 'Óculos VR Quest 2', categoria: 'Realidade Virtual' },
    { id: 5, nome: 'Osciloscópio Digital', categoria: 'Medição' },
    
    // Novos equipamentos de TI e Audiovisual
    { id: 6, nome: 'Portátil Dell Latitude', categoria: 'Computação' },
    { id: 7, nome: 'Projetor Multimédia Epson', categoria: 'Audiovisual' },
    { id: 8, nome: 'Câmara Canon DSLR', categoria: 'Audiovisual' },
    { id: 9, nome: 'Mesa Digitalizadora Wacom', categoria: 'Design' },
    { id: 10, nome: 'Tablet iPad Pro', categoria: 'Computação' },

    // Novos equipamentos de Eletrónica e Engenharias
    { id: 11, nome: 'Multímetro Digital Fluke', categoria: 'Medição' },
    { id: 12, nome: 'Fonte de Alimentação de Bancada', categoria: 'Eletrónica' },
    { id: 13, nome: 'Estação de Soldar Hikari', categoria: 'Eletrónica' },
    { id: 14, nome: 'Drone DJI Mini 3', categoria: 'Robótica' },
    { id: 15, nome: 'Microscópio Ótico Binocular', categoria: 'Biologia' }
];

let solicitacoes = JSON.parse(localStorage.getItem('solicitacoesLab')) || [];
let inventario = JSON.parse(localStorage.getItem('inventarioLab')) || inventarioBase;

// --- FUNÇÃO DE TOASTS (NOTIFICAÇÕES FLUTUANTES) ---
function mostrarToast(mensagem, tipo = 'aviso') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    toast.innerText = mensagem;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3600);
}

// --- 4. LÓGICA DE AUTENTICAÇÃO E UTILIZADORES ---

function atualizarUsuarioNaBase() {
    if (!usuarioAtual) return;
    const index = usuarios.findIndex(u => u.matricula === usuarioAtual.matricula);
    if (index !== -1) {
        usuarios[index] = usuarioAtual;
        localStorage.setItem('usuariosLab', JSON.stringify(usuarios));
        localStorage.setItem('usuarioAtualLab', JSON.stringify(usuarioAtual));
    }
}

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

// Registar novo utilizador
formCadastro.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('cad-nome').value;
    const matricula = document.getElementById('cad-matricula').value;
    const senha = document.getElementById('cad-senha').value;

    if (usuarios.some(u => u.matricula === matricula)) {
        mostrarToast('Matrícula já registada!', 'erro');
        return;
    }

    usuarios.push({ nome, matricula, senha, dataFimSuspensao: null });
    localStorage.setItem('usuariosLab', JSON.stringify(usuarios));
    mostrarToast('Registo realizado com sucesso! Inicie sessão.', 'sucesso');
    
    formCadastro.reset();
    telaCadastro.classList.add('hidden');
    telaLogin.classList.remove('hidden');
});

// Iniciar Sessão
formLogin.addEventListener('submit', (e) => {
    e.preventDefault();
    const matricula = document.getElementById('login-matricula').value;
    const senha = document.getElementById('login-senha').value;

    const user = usuarios.find(u => u.matricula === matricula && u.senha === senha);

    if (user) {
        usuarioAtual = user;
        localStorage.setItem('usuarioAtualLab', JSON.stringify(usuarioAtual));
        formLogin.reset();
        mostrarToast('Sessão iniciada com sucesso!', 'sucesso');
        iniciarSessao();
    } else {
        mostrarToast('Matrícula ou palavra-passe incorretos!', 'erro');
    }
});

// Terminar Sessão
btnSair.addEventListener('click', () => {
    usuarioAtual = null;
    localStorage.removeItem('usuarioAtualLab');
    
    telaHome.classList.add('hidden');
    telaInventario.classList.add('hidden');
    infoUsuario.classList.add('hidden');
    telaLogin.classList.remove('hidden');
    
    mostrarToast('Sessão terminada.', 'aviso');
});

// Verifica estado inicial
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
    
    atualizarEstado();
}

// --- 5. NAVEGAÇÃO DO DASHBOARD ---
btnIrInventario.addEventListener('click', () => {
    telaHome.classList.add('hidden');
    telaInventario.classList.remove('hidden');
});

btnVoltarHome.addEventListener('click', () => {
    telaInventario.classList.add('hidden');
    telaHome.classList.remove('hidden');
});

// --- 6. LÓGICA DO SISTEMA (Inventário, Cartões e Multas) ---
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

// Submeter uma Nova Solicitação
formSolicitacao.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // VERIFICAÇÃO DE SUSPENSÃO
    if (usuarioAtual && usuarioAtual.dataFimSuspensao) {
        const agora = Date.now();
        if (agora < usuarioAtual.dataFimSuspensao) {
            const diasRestantes = Math.ceil((usuarioAtual.dataFimSuspensao - agora) / (1000 * 60 * 60 * 24));
            mostrarToast(`Acesso Negado: Está suspenso por atraso na devolução. Faltam ${diasRestantes} dia(s) de bloqueio.`, 'erro');
            return;
        } else {
            usuarioAtual.dataFimSuspensao = null;
            atualizarUsuarioNaBase();
        }
    }
    
    const equipamentoId = parseInt(equipamentoSelect.value);
    const equipamentoEscolhido = inventario.find(item => item.id === equipamentoId);
    
    if (!equipamentoEscolhido) return;

    const novaSolicitacao = {
        id: Date.now(),
        aluno: usuarioAtual.nome,
        equipamentoId: equipamentoEscolhido.id,
        nomeEquipamento: equipamentoEscolhido.nome,
        categoria: equipamentoEscolhido.categoria,
        tempoRestante: 60, // Temporizador de teste visual (60 segundos)
        status: 'Ativo'
    };
    
    solicitacoes.push(novaSolicitacao);
    atualizarEstado();
    mostrarToast('Equipamento solicitado com sucesso!', 'sucesso');
});

// Renderizar os Cartões (Apenas redesenha os cartões, não o formulário)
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

        let textoTempo = `<p class="tempo">Tempo Restante: ${req.tempoRestante}s</p>`;
        if (req.tempoRestante < 0) {
            const diasMulta = Math.abs(req.tempoRestante);
            textoTempo = `<p class="tempo" style="color: #c0392b;">Em atraso! Multa gerada: ${diasMulta} dia(s)</p>`;
        }

        let botaoHTML = '';
        if (usuarioAtual && usuarioAtual.nome === req.aluno) {
            botaoHTML = `<button onclick="devolverEquipamento(${req.id})">Registar Devolução</button>`;
        } else {
            botaoHTML = `<button disabled style="background-color: #bdc3c7; cursor: not-allowed; color: #7f8c8d;">Em uso por ${req.aluno}</button>`;
        }

        const card = document.createElement('div');
        card.className = `card ${req.tempoRestante <= 0 ? 'atraso-critico' : ''}`;
        
        card.innerHTML = `
            <h3>${req.nomeEquipamento}</h3>
            <p><strong>Investigador:</strong> ${req.aluno}</p>
            ${textoTempo}
            <div class="barra-progresso-container">
                <div class="barra-progresso-fill" style="width: ${porcentagem}%; background-color: ${corBarra};"></div>
            </div>
            ${botaoHTML}
        `;
        cardsContainer.appendChild(card);
    });
    
    ativosCount.innerText = ativos;
    disponiveisCount.innerText = inventario.length - ativos;
}

// Devolver Equipamento
window.devolverEquipamento = function(id) {
    const solicitacao = solicitacoes.find(req => req.id === id);
    
    if (solicitacao && usuarioAtual && solicitacao.aluno === usuarioAtual.nome) {
        
        if (solicitacao.tempoRestante < 0) {
            const diasSuspensao = Math.abs(solicitacao.tempoRestante);
            const milissegundosSuspensao = diasSuspensao * 24 * 60 * 60 * 1000;
            
            usuarioAtual.dataFimSuspensao = Date.now() + milissegundosSuspensao;
            atualizarUsuarioNaBase();
            
            mostrarToast(`ATENÇÃO: Devolveu com atraso. A sua conta foi suspensa por ${diasSuspensao} dia(s).`, 'erro');
        } else {
            mostrarToast('Equipamento devolvido com sucesso!', 'sucesso');
        }

        solicitacoes = solicitacoes.filter(req => req.id !== id);
        atualizarEstado();
    } else {
        mostrarToast('Acesso negado: Só pode devolver os seus próprios equipamentos.', 'erro');
    }
}

// Temporizador Global (Modificado para não interferir na caixa de seleção)
setInterval(() => {
    let houveAlteracao = false;
    solicitacoes.forEach(req => {
        req.tempoRestante--;
        houveAlteracao = true;
    });
    
    if (houveAlteracao && usuarioAtual) {
        // Atualiza apenas os cartões visualmente para não apagar o seletor do formulário
        localStorage.setItem('solicitacoesLab', JSON.stringify(solicitacoes));
        renderizarCards();
    }
}, 1000);

// Início do Fluxo
verificarSessao();