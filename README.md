# 🧪 LabShare - Dashboard de Gestão de Laboratórios

![Status do Projeto](https://img.shields.io/badge/Status-Concluído-success)
![Tecnologia](https://img.shields.io/badge/Tecnologia-Vanilla_JS-f1c40f)

## 📌 Sobre o Projeto
O **LabShare** é uma Single Page Application (SPA) desenvolvida para otimizar e controlar o empréstimo de equipamentos dos laboratórios da UFRA (Campus Capitão Poço). O sistema permite que alunos e pesquisadores solicitem materiais, acompanhem o tempo de uso através de um painel interativo e realizem devoluções de forma segura.

O projeto foi construído focando em uma excelente Experiência de Usuário (UX) e na aplicação de regras de negócio reais, operando inteiramente no navegador do usuário sem a necessidade de um servidor backend no momento da avaliação.

## ✨ Funcionalidades Principais

* **🔐 Autenticação Simulada:** Sistema de Login e Cadastro de alunos utilizando o armazenamento local do navegador.
* **📦 Gestão de Inventário Dinâmica:** Catálogo com 15 equipamentos divididos por categorias (Computação, Audiovisual, Eletrônica, Robótica, etc.). Os itens somem da lista de opções quando estão em uso.
* **⏱️ Monitoramento em Tempo Real:** Cartões de empréstimo com barra de progresso visual que muda de cor (Verde ➡️ Amarelo ➡️ Vermelho) conforme o tempo se esgota.
* **🛡️ Controle de Permissões:** Apenas o usuário que solicitou o equipamento tem permissão para registrar a devolução. O botão fica bloqueado para terceiros.
* **⚖️ Sistema de Penalidades (Multas):** Se o equipamento não for devolvido no prazo estipulado, o tempo se torna negativo e gera "Dias de Suspensão". Usuários suspensos são bloqueados automaticamente pelo sistema ao tentarem realizar novas solicitações.
* **🔔 Notificações (Toasts):** Alertas flutuantes elegantes e não-bloqueantes para informar sucesso, erros ou avisos, substituindo os antigos `alerts` do navegador.

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído puramente com tecnologias front-end nativas, visando alta performance e facilidade de execução local:

* **HTML5:** Estruturação semântica em formato Single Page.
* **CSS3:** Estilização moderna, responsividade, animações de interface (Keyframes) e transições suaves.
* **JavaScript (ES6+):** Manipulação da DOM, regras de negócio, temporizadores (setInterval) e renderização condicional.
* **LocalStorage API:** Persistência de dados local. Os cadastros, inventário e empréstimos não se perdem ao recarregar a página.

## 🚀 Como Executar o Projeto

Como o sistema não requer instalação de pacotes ou servidores, executá-lo é extremamente simples:

1. Faça o download ou clone este repositório para a sua máquina.
2. Abra a pasta do projeto.
3. Dê um duplo clique no arquivo `index.html` para abri-lo no seu navegador padrão (Google Chrome, Firefox, Edge, etc.).
4. **Dica para Avaliação:** Para testar o projeto do absoluto zero (sem dados de testes anteriores salvos no seu navegador), recomenda-se abrir o arquivo `index.html` em uma **Guia Anônima**.

## 📂 Estrutura de Arquivos

```text
📦 LabShare
 ┣ 📜 index.html   # Esqueleto da aplicação e marcação de blocos (telas)
 ┣ 📜 style.css    # Regras visuais, barra de progresso, cards e notificações
 ┣ 📜 script.js    # Lógica de negócio, controle de sessão e persistência
 ┗ 📜 README.md    # Documentação do projeto