// ==== VARIÁVEIS GLOBAIS ====
let currentIndex = 0;
let answers = [];
let chart = null;

const QUESTIONS = [
    { 
      q: "1. O que é o mercado financeiro?", 
      opts: [
        "Um local físico onde apenas moedas são trocadas.",
        "Um ambiente onde ocorre a negociação de ativos financeiros, como ações, títulos e moedas.",
        "Exclusivamente o mercado de ações, como a B3.",
        "O conjunto de bancos de um país."
      ], 
      a: 1 
    },
    { 
      q: "2. Qual é o principal órgão regulador e fiscalizador do mercado de capitais no Brasil?", 
      opts: [
        "Banco Central do Brasil (BCB)",
        "B3 (Brasil, Bolsa, Balcão)",
        "Comissão de Valores Mobiliários (CVM)",
        "ANBIMA"
      ], 
      a: 2 
    },
    { 
      q: "3. O que representa o Ibovespa (IBOV)?", 
      opts: [
        "O lucro de todas as empresas listadas na B3.",
        "A taxa de juros básica da economia brasileira.",
        "O principal indicador de desempenho médio das cotações das ações mais negociadas na B3.",
        "O volume total de dinheiro negociado na bolsa de valores diariamente."
      ], 
      a: 2 
    },
    { 
      q: "4. Qual a principal diferença entre Renda Fixa e Renda Variável?", 
      opts: [
        "Renda Fixa sempre rende mais que Renda Variável.",
        "Renda Fixa não tem risco, e Renda Variável tem muito risco.",
        "Em Renda Fixa, a forma de remuneração é conhecida no momento da aplicação; em Renda Variável, não.",
        "Renda Fixa é investimento em bancos, e Renda Variável é em ações."
      ], 
      a: 2 
    },
    { 
      q: "5. O que é a Taxa Selic?", 
      opts: [
        "A taxa de inflação oficial do Brasil.",
        "A taxa básica de juros da economia brasileira.",
        "O retorno médio da poupança.",
        "A taxa cobrada para investir no Tesouro Direto."
      ], 
      a: 1 
    },
    { 
      q: "6. Qual dos seguintes NÃO é um título de Renda Fixa?", 
      opts: [
        "Ações",
        "CDB (Certificado de Depósito Bancário)",
        "Tesouro Selic",
        "Debêntures"
      ], 
      a: 0 
    },
    { 
      q: "7. O que é uma Ação?", 
      opts: [
        "Um título de dívida emitido pelo governo.",
        "Um empréstimo que o investidor faz para um banco.",
        "A menor parcela do capital social de uma empresa.",
        "Um contrato que dá o direito de comprar ou vender algo no futuro."
      ], 
      a: 2 
    },
    { 
      q: "8. O que significa 'liquidez' em um investimento?", 
      opts: [
        "A garantia de que o investimento não terá prejuízo.",
        "O potencial de alta rentabilidade do ativo.",
        "A facilidade e velocidade de converter o investimento em dinheiro.",
        "O prazo de vencimento final do título."
      ], 
      a: 2 
    },
    { 
      q: "9. O que é um Fundo de Investimento?", 
      opts: [
        "Um tipo de ação que paga dividendos mensais.",
        "Um investimento garantido pelo FGC (Fundo Garantidor de Créditos).",
        "Uma comunhão de recursos de diversos investidores (cotistas) gerida por um profissional.",
        "Um título de Renda Fixa emitido por bancos."
      ], 
      a: 2 
    },
    { 
      q: "10. Qual a principal função da B3 (Brasil, Bolsa, Balcão)?", 
      opts: [
        "Regular e fiscalizar todas as instituições financeiras do país.",
        "Definir a taxa básica de juros (Selic).",
        "Garantir os depósitos na poupança em caso de falência do banco.",
        "Prover um ambiente seguro para a negociação de ações, títulos e outros ativos financeiros."
      ], 
      a: 3 
    },
    { 
      q: "11. O que é 'diversificação' de investimentos?", 
      opts: [
        "Investir todo o dinheiro no ativo que está rendendo mais no momento.",
        "Comprar apenas ações de empresas do mesmo setor.",
        "Distribuir os recursos em diferentes tipos de ativos para reduzir o risco total.",
        "Investir apenas em Renda Fixa para não ter riscos."
      ], 
      a: 2 
    },
    { 
      q: "12. O risco de uma empresa ou governo não honrar seus pagamentos de dívida é chamado de:", 
      opts: [
        "Risco de Mercado",
        "Risco de Liquidez",
        "Risco de Crédito",
        "Risco Operacional"
      ], 
      a: 2 
    },
    { 
      q: "13. Qual análise foca nos 'fundamentos' da empresa (lucros, dívidas, setor) para avaliar o preço de uma ação?", 
      opts: [
        "Análise Técnica",
        "Análise Fundamentalista",
        "Análise de Sentimento",
        "Análise Quantitativa"
      ], 
      a: 1 
    },
    { 
      q: "14. Qual análise utiliza principalmente gráficos e padrões de preços históricos para tomar decisões de curto prazo?", 
      opts: [
        "Análise Técnica",
        "Análise Fundamentalista",
        "Análise Macroeconômica",
        "Análise de Balanço"
      ], 
      a: 0 
    },
    { 
      q: "15. O que é um contrato de Opção no mercado financeiro?", 
      opts: [
        "Um tipo de ação preferencial que sempre paga dividendos.",
        "Um título de Renda Fixa com rentabilidade opcional.",
        "Um contrato que dá ao titular o direito (mas não a obrigação) de comprar ou vender um ativo por um preço específico.",
        "A opção de escolher entre diferentes fundos de investimento em uma corretora."
      ], 
      a: 2 
    },
    { 
      q: "16. O que é o 'Come-Cotas' em fundos de investimento?", 
      opts: [
        "A taxa de administração cobrada pelo gestor do fundo.",
        "Um bônus pago aos cotistas mais antigos do fundo.",
        "A antecipação semestral do Imposto de Renda sobre os rendimentos de alguns tipos de fundos.",
        "A taxa de performance paga ao gestor quando ele supera o benchmark."
      ], 
      a: 2 
    },
    { 
      q: "17. O Tesouro Direto é uma plataforma online que permite a pessoas físicas comprarem:", 
      opts: [
        "Ações de empresas estatais.",
        "Títulos de dívida do Governo Federal.",
        "CDBs dos maiores bancos do país.",
        "Moedas estrangeiras, como Dólar e Euro."
      ], 
      a: 1 
    },
    { 
      q: "18. O que é 'Volatilidade'?", 
      opts: [
        "A garantia de retorno de um investimento.",
        "A frequência com que uma ação paga dividendos.",
        "A intensidade e frequência das variações no preço de um ativo.",
        "O volume total negociado de um ativo em um dia."
      ], 
      a: 2 
    },
    { 
      q: "19. O que são Debêntures?", 
      opts: [
        "Títulos de dívida emitidos por empresas (sociedades anônimas) para captar recursos.",
        "Títulos de Renda Fixa emitidos por bancos para financiar o setor imobiliário.",
        "Ações de empresas que estão endividadas.",
        "Fundos de investimento que investem em empresas falidas."
      ], 
      a: 0 
    },
    { 
      q: "20. Qual entidade garante parte dos depósitos e investimentos (como CDB e Poupança) em caso de falência de um banco?", 
      opts: [
        "Banco Central (BCB)",
        "Tesouro Nacional",
        "Comissão de Valores Mobiliários (CVM)",
        "Fundo Garantidor de Créditos (FGC)"
      ], 
      a: 3 
    },
    { 
      q: "21. O que é o Mercado Primário?", 
      opts: [
        "O mercado onde investidores negociam ações entre si na B3.",
        "O mercado onde as empresas vendem seus ativos pela primeira vez aos investidores.",
        "O mercado exclusivo para Títulos PúblicOS Federais.",
        "O mercado de investimentos mais seguros, como a poupança."
      ], 
      a: 1 
    },
    { 
      q: "22. O que é o Mercado Secundário?", 
      opts: [
        "O mercado onde ocorrem os IPOs (Ofertas Públicas Iniciais).",
        "O mercado de investimentos de segunda linha ou mais arriscados.",
        "Onde os investidores negociam ativos (como ações) entre si, após a emissão inicial.",
        "O mercado onde apenas derivativos são negociados."
      ], 
      a: 2 
    }
];


// ==== ELEMENTOS ====
const homeScreen = document.getElementById("homeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const progressBar = document.getElementById("progressBar");
const qNumber = document.getElementById("qNumber");
const qText = document.getElementById("qText");
const choices = document.getElementById("choices");
const scoreDisplay = document.getElementById("scoreDisplay");
const correctAnswers = document.getElementById("correctAnswers");
const funMessage = document.getElementById("funMessage");
const ebookMessage = document.getElementById("ebook-message"); 

// ==== NAVEGAÇÃO ====
document.getElementById("startBtn").onclick = () => {
    homeScreen.classList.remove("active");
    quizScreen.classList.add("active");
    renderQuestion();
};

document.getElementById("prevBtn").onclick = () => {
    if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
    }
};

document.getElementById("nextBtn").onclick = () => {
    const selected = document.querySelector('input[name="q"]:checked');
    if (selected) {
        answers[currentIndex] = parseInt(selected.value);
        currentIndex++;
        renderQuestion();
    } else {
        showAlert("Selecione uma resposta!", "Atenção");
    }
};

document.getElementById("finishBtn").onclick = () => {
    const selected = document.querySelector('input[name="q"]:checked');
    if (selected) {
        answers[currentIndex] = parseInt(selected.value);
        quizScreen.classList.remove("active");
        showResult(); 
    } else {
        showAlert("Responda a última pergunta antes de finalizar!", "Ops!");
    }
};

// ==== RENDERIZAR PERGUNTAS ====
function renderQuestion() {
    const q = QUESTIONS[currentIndex];
    qNumber.innerText = `Pergunta ${currentIndex + 1} de ${QUESTIONS.length}`;
    qText.innerText = q.q;
    choices.innerHTML = "";

    q.opts.forEach((opt, i) => {
        const label = document.createElement("label");
        label.className = "choice";
        label.innerHTML = `<input type="radio" name="q" value="${i}" ${answers[currentIndex]===i?'checked':''}> ${opt}`;
        
        label.addEventListener('click', () => {
            document.querySelectorAll('.choice').forEach(l => l.classList.remove('selected'));
            label.classList.add('selected');
        });
        
        if (answers[currentIndex] === i) {
            label.classList.add('selected');
        }
        
        choices.appendChild(label);
    });

    progressBar.style.width = ((currentIndex) / QUESTIONS.length * 100) + "%";
    document.getElementById("prevBtn").style.display = currentIndex === 0 ? 'none' : 'inline-block';
    document.getElementById("nextBtn").style.display = currentIndex === QUESTIONS.length - 1 ? 'none' : 'inline-block';
    document.getElementById("finishBtn").style.display = currentIndex === QUESTIONS.length - 1 ? 'inline-block' : 'none';
}

// ==== ALERTAS ====
function showAlert(message, title = "Aviso") {
    const existing = document.querySelector(".custom-alert");
    if (existing) existing.remove();

    const alertBox = document.createElement("div");
    alertBox.classList.add("custom-alert");
    alertBox.innerHTML = `
        <div class="alert-content">
            <h2>${title}</h2>
            <p>${message}</p>
            <button id="closeAlertBtn">OK</button>
        </div>
    `;
    document.body.appendChild(alertBox);
    setTimeout(() => alertBox.classList.add("active"), 10);

    document.getElementById("closeAlertBtn").onclick = () => alertBox.remove();
}

// ==== RESULTADO FINAL ====
function showResult() {
    resultScreen.classList.add("active");
    const correct = answers.reduce((acc, val, i) => acc + (val === QUESTIONS[i].a ? 1 : 0), 0);
    const percentage = Math.round((correct / QUESTIONS.length) * 100);
    
    correctAnswers.textContent = correct;
    scoreDisplay.textContent = `${percentage}%`;
    
    // Define a mensagem divertida
    if (percentage === 100) {
        funMessage.textContent = "Excelente! Você é o próximo Warren Buffett! 🤓";
    } else if (percentage >= 80) {
        funMessage.textContent = "Impressionante! Você entende muito do mercado.";
    } else if (percentage >= 50) {
        funMessage.textContent = "Bom trabalho! Você está no caminho certo.";
    } else {
        funMessage.textContent = "Não desanime! O mercado é complexo. Continue estudando! 💪";
    }

    // Lógica da mensagem do E-book
    let ebookText = "";
    if (percentage >= 80) {
        ebookText = "Impressionante! Você já sabe muito. Nosso e-book é perfeito para você refinar suas estratégias e se manter atualizado sobre as tendências do mercado.";
    } else if (percentage >= 50) {
        ebookText = "Bom trabalho! Você já tem uma boa noção. Que tal aprofundar seus conhecimentos e dominar os detalhes com nosso e-book avançado?";
    } else {
        ebookText = "Não desanime! O mercado é complexo. Para construir uma base sólida, confira nosso e-book completo e saia na frente!";
    }
    ebookMessage.textContent = ebookText;


    if (chart) chart.destroy();

    // =============================================
    // AQUI ESTÁ A CORREÇÃO: "id" -> "2d"
    // =============================================
    const ctx = document.getElementById("iqChart").getContext("2d");
    // =============================================

    const mediaSimulada = 12;

    chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Você", "Média (Simulada)"],
            datasets: [{
                label: "Acertos",
                data: [correct, mediaSimulada],
                backgroundColor: ["#007bff", "#94a3b8"],
                borderRadius: 6
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: { 
                y: { 
                    beginAtZero: true, 
                    max: QUESTIONS.length
                } 
            }
        }
    });
}