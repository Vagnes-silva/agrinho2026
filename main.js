// Dados dos desafios
const desafiosData = [
    {
        id: 1,
        titulo: "Monocultura Intensiva (Sojização)",
        descricao: "Dependência excessiva da soja reduz biodiversidade, aumenta vulnerabilidade a pragas e esgota nutrientes do solo.",
        icone: "🌽",
        tipo: "todos",
        detalhe: "Na região norte do Paraná, mais de 70% da área cultivável é ocupada por soja em rotação limitada. Isso exige alto uso de fertilizantes e pesticidas."
    },
    {
        id: 2,
        titulo: "Degradação e Erosão do Solo",
        descricao: "Perda de matéria orgânica, compactação e erosão reduzem a fertilidade natural do solo ao longo do tempo.",
        icone: "🏞️",
        tipo: "todos",
        detalhe: "65% dos produtores relatam perda significativa de solo por erosão laminar, especialmente em áreas com relevo ondulado."
    },
    {
        id: 3,
        titulo: "Ferrugem Asiática e Resistência",
        descricao: "Doença que exige vazio sanitário e uso intensivo de fungicidas, aumentando custos e riscos ambientais.",
        icone: "🍄",
        tipo: "grande",
        detalhe: "A ferrugem asiática da soja causa perdas anuais de até 30% se não controlada. O vazio sanitário é desafiador para pequenos produtores."
    },
    {
        id: 4,
        titulo: "Custo da Inovação Sustentável",
        descricao: "Tecnologias como ILPF e biológicos exigem investimento inicial e assistência técnica especializada.",
        icone: "💰",
        tipo: "pequeno",
        detalhe: "Pequenos produtores têm dificuldade de acesso a crédito e máquinas para plantio direto ou rotação complexa."
    },
    {
        id: 5,
        titulo: "Falta de Assistência Técnica",
        descricao: "Extensão rural insuficiente para orientar práticas agroecológicas e manejo integrado.",
        icone: "📋",
        tipo: "pequeno",
        detalhe: "Menos de 30% dos pequenos produtores recebem acompanhamento técnico regular na região."
    },
    {
        id: 6,
        titulo: "Pressão por Alta Produtividade",
        descricao: "Mercado exige escala e produtividade imediata, dificultando transição para sistemas mais sustentáveis.",
        icone: "⚖️",
        tipo: "grande",
        detalhe: "Grandes produtores enfrentam dilema entre lucro de curto prazo e investimento em sustentabilidade."
    }
];

// Variável global para o gráfico
let chart;

// Carregar cards na home
function loadHomeCards() {
    const grid = document.getElementById('desafios-grid');
    if(grid) {
        grid.innerHTML = desafiosData.slice(0, 3).map(d => `
            <div class="card" onclick="showModal('${d.titulo}', '${d.detalhe}')">
                <div class="card-icon">${d.icone}</div>
                <h3>${d.titulo}</h3>
                <p>${d.descricao}</p>
                <div class="card-badge">Clique para saber mais</div>
            </div>
        `).join('');
    }
}

// Carregar desafios na página desafios
function loadDesafiosList(filtro = 'todos') {
    const container = document.getElementById('desafios-list');
    if(!container) return;
    
    let filtrados;
    if(filtro === 'todos') {
        filtrados = desafiosData;
    } else {
        filtrados = desafiosData.filter(d => d.tipo === filtro || d.tipo === 'todos');
    }
    
    container.innerHTML = filtrados.map(d => `
        <div class="card" onclick="showModal('${d.titulo}', '${d.detalhe}')">
            <div class="card-icon">${d.icone}</div>
            <h3>${d.titulo}</h3>
            <p>${d.descricao}</p>
            <div class="card-badge">${d.tipo === 'pequeno' ? '👨‍🌾 Pequeno produtor' : d.tipo === 'grande' ? '🚜 Grande produtor' : '📌 Geral'}</div>
        </div>
    `).join('');
}

// Função para filtrar desafios
function filterDesafios(tipo) {
    // Atualizar classe ativa dos botões
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    loadDesafiosList(tipo);
}

// Calcular sustentabilidade
function calcularSustentabilidade() {
    const cultivo = document.getElementById('cultivo').value;
    const manejo = document.getElementById('manejo').value;
    const pragas = document.getElementById('pragas').value;
    
    let pontos = 0;
    
    // Pontuação para cultivo
    if(cultivo === 'diversificado') pontos += 40;
    else if(cultivo === 'rotacao') pontos += 25;
    else pontos += 5;
    
    // Pontuação para manejo do solo
    if(manejo === 'conservacionista') pontos += 35;
    else if(manejo === 'plantiodireto') pontos += 20;
    else pontos += 5;
    
    // Pontuação para controle de pragas
    if(pragas === 'biologico') pontos += 25;
    else if(pragas === 'integrado') pontos += 15;
    else pontos += 5;
    
    // Mensagem personalizada
    let mensagem = "";
    if(pontos >= 80) {
        mensagem = "🌟 Excelente! Sua propriedade está no caminho da sustentabilidade avançada. Continue investindo em boas práticas!";
    } else if(pontos >= 50) {
        mensagem = "🌱 Bom trabalho! Você já adota práticas importantes, mas ainda pode melhorar. Invista em diversificação e manejo biológico.";
    } else {
        mensagem = "⚠️ Atenção! Sua propriedade tem alto risco ambiental. Considere mudar para plantio direto, rotação de culturas e controle biológico de pragas.";
    }
    
    const resultDiv = document.getElementById('resultado-simulador');
    resultDiv.innerHTML = `<strong>Sua pontuação: ${pontos}/100</strong><br>${mensagem}<br><br>💡 Recomendação: Procure o EMATER ou consultoria da UEL para assistência técnica gratuita.`;
    resultDiv.classList.add('show');
}

// Inicializar gráfico
function initChart() {
    const ctx = document.getElementById('impactChart').getContext('2d');
    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Produtividade (sc/ha)', 'Saúde do Solo (índice)', 'Biodiversidade', 'Custo com Insumos (R$/ano)'],
            datasets: [
                {
                    label: 'Monocultura Convencional',
                    data: [55, 38, 22, 1200],
                    backgroundColor: '#ff9800',
                    borderRadius: 8
                },
                {
                    label: 'Sistema Sustentável (ILPF/Rotação)',
                    data: [62, 82, 75, 850],
                    backgroundColor: '#2e7d32',
                    borderRadius: 8
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { 
                    position: 'top' 
                },
                tooltip: { 
                    callbacks: { 
                        label: (ctx) => `${ctx.dataset.label}: ${ctx.raw} ${ctx.raw > 100 ? '%' : 'unidades'}` 
                    } 
                }
            }
        }
    });
}

// Mostrar modal
function showModal(title, text) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-text').innerHTML = text;
    document.getElementById('modal').style.display = 'flex';
}

// Fechar modal
function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// Navegação entre seções
function showSection(section) {
    document.getElementById('home-section').style.display = section === 'home' ? 'block' : 'none';
    document.getElementById('desafios-section').style.display = section === 'desafios' ? 'block' : 'none';
    document.getElementById('solucoes-section').style.display = section === 'solucoes' ? 'block' : 'none';
    document.getElementById('contato-section').style.display = section === 'contato' ? 'block' : 'none';
    
    if(section === 'desafios') {
        loadDesafiosList('todos');
    }
}

// Configurar formulário de contato
function setupContactForm() {
    const form = document.getElementById('contactForm');
    if(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const cidade = document.getElementById('cidade').value;
            const mensagem = document.getElementById('mensagem').value;
            
            const relato = { 
                nome, 
                email, 
                cidade, 
                mensagem, 
                data: new Date().toLocaleString() 
            };
            
            let relatos = JSON.parse(localStorage.getItem('relatosProdutores') || '[]');
            relatos.push(relato);
            localStorage.setItem('relatosProdutores', JSON.stringify(relatos));
            
            const feedback = document.getElementById('form-feedback');
            feedback.innerHTML = '✅ Relato enviado com sucesso! Obrigado por contribuir.';
            this.reset();
            
            setTimeout(() => {
                feedback.innerHTML = '';
            }, 3000);
        });
    }
}

// Fechar modal ao clicar fora
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if(event.target === modal) {
        closeModal();
    }
};

// Inicialização quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    loadHomeCards();
    initChart();
    setupContactForm();
    
    // Mostrar home por padrão
    showSection('home');
});