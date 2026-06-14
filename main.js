document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        const originalText = link.textContent;
        link.innerHTML = `
            <span class="nav-line-left"></span>
            <span class="nav-text">${originalText}</span>
            <span class="nav-line-right"></span>
        `;
    });

    const menuBtn = document.getElementById('menuMobileBtn');
    const nav = document.querySelector('.nav');
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            nav.classList.toggle('aberto');
        });
        
        const navLinksMobile = nav.querySelectorAll('a');
        navLinksMobile.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('aberto');
            });
        });
    }
    
    const solucoesPorPerfil = {
        restaurante: `<h3>🍽️ Soluções para Restaurantes</h3><p><strong>Estufa de ervas finas e flores comestíveis:</strong> reduza custos, rastreabilidade e pratos exclusivos.</p><ul><li>Modelos gourmet 2 a 10m²</li><li>Manjericão, alecrim, capuchinha, orégano, flores comestíveis</li><li>Economia de até 70% em ervas frescas</li><li>Cardápio regenerativo e ingredientes colhidos na hora</li></ul><button class="btn-fechar-solucao" onclick="window.fecharSolucao()">Fechar</button>`,
        familiarural: `<h3>👨‍🌾 Famílias Rurais</h3><p><strong>Autossuficiência com estufa de baixo custo:</strong> produção anual de hortaliças e medicinais.</p><ul><li>Materiais regionais (bambu, lona reciclada)</li><li>Segurança alimentar: hortelã, boldo, alface, rúcula</li><li>Renda extra com excedentes</li><li>Compostagem e água de chuva</li></ul><button class="btn-fechar-solucao" onclick="window.fecharSolucao()">Fechar</button>`,
        professores: `<h3>📚 Escolas e Pedagogia</h3><p><strong>Estufa laboratório vivo:</strong> integração curricular e alimentação saudável.</p><ul><li>Projetos interdisciplinares</li><li>Materiais recicláveis (menos de R$200)</li><li>Planos de aula prontos</li><li>Feira de trocas e merenda escolar</li></ul><button class="btn-fechar-solucao" onclick="window.fecharSolucao()">Fechar</button>`,
        urbanos: `<h3>🏙️ Moradores Urbanos</h3><p><strong>Estufa vertical ou varanda:</strong> temperos e medicinais em pequenos espaços.</p><ul><li>Estruturas com PVC, pallets ou garrafas PET</li><li>Manjericão, hortelã, pimenta, salsa</li><li>Irrigação por garrafa pet (R$0)</li><li>Compostagem doméstica e adubação natural</li></ul><button class="btn-fechar-solucao" onclick="window.fecharSolucao()">Fechar</button>`,
        agricultor: `<h3>🚜 Pequenos Agricultores</h3><p><strong>Estufa de alto valor agregado:</strong> aumento de renda com cultivos protegidos.</p><ul><li>Pimentas especiais, microverdes, tomates cereja</li><li>Estufa 50-200m², retorno em até 8 meses</li><li>Agregação de valor: geleias, molhos, desidratados</li><li>Conexão com restaurantes e PAA/PNAE</li></ul><button class="btn-fechar-solucao" onclick="window.fecharSolucao()">Fechar</button>`
    };
    
    const solucaoDiv = document.getElementById('solucaoDinamica');
    const conteudoSolucao = document.getElementById('conteudoSolucao');
    
    window.mostrarSolucao = function(perfil) {
        if (solucoesPorPerfil[perfil]) {
            conteudoSolucao.innerHTML = solucoesPorPerfil[perfil];
            solucaoDiv.classList.add('ativa');
            solucaoDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            conteudoSolucao.innerHTML = `<p>🧩 Soluções em breve!</p><button class="btn-fechar-solucao" onclick="window.fecharSolucao()">Fechar</button>`;
            solucaoDiv.classList.add('ativa');
        }
    };
    
    window.fecharSolucao = function() {
        solucaoDiv.classList.remove('ativa');
        conteudoSolucao.innerHTML = `<p style="text-align: center;">✨ Clique em um dos perfis acima para ver as soluções personalizadas de estufa + sustentabilidade.</p>`;
    };
    
    // Eventos para os botões dos cards expansivos
    document.querySelectorAll('.btn-solucao-card').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            window.mostrarSolucao(this.getAttribute('data-perfil'));
        });
    });
    
    // Eventos para os cards expansivos (clique no card)
    document.querySelectorAll('.card-expansivo').forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.classList.contains('btn-solucao-card')) return;
            window.mostrarSolucao(this.getAttribute('data-perfil'));
        });
    });
    
    // Eventos para os cards 3D
    document.querySelectorAll('.btn-solucao-3d').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            window.mostrarSolucao(this.getAttribute('data-perfil'));
        });
    });
    
    document.querySelectorAll('.card-3d').forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.classList.contains('btn-solucao-3d')) return;
            window.mostrarSolucao(this.getAttribute('data-perfil'));
        });
    });
    
    // Calculadoras
    document.getElementById('calcAgua')?.addEventListener('click', () => {
        let area = parseFloat(document.getElementById('areaAgua').value);
        if (isNaN(area) || area <= 0) area = 20;
        const tradicional = area * 70, estufa = area * 25, eco = tradicional - estufa;
        const perc = ((eco / tradicional) * 100).toFixed(0);
        document.getElementById('resultAgua').innerHTML = `💧 Tradicional: ${tradicional} L/mês<br>🌱 Estufa: ${estufa} L/mês<br>✅ Economia: ${eco} L (${perc}% menos água)`;
    });
    
    document.getElementById('calcCarbono')?.addEventListener('click', () => {
        const tipo = document.getElementById('tipoPerfilCarbono').value;
        const msgs = { restaurante: '🍽️ Restaurante: ~120 kg CO₂/ano evitados', familiarural: '👨‍🌾 Família rural: 80 kg CO₂/ano', urbano: '🏙️ Urbano: 50 kg CO₂/ano', agricultor: '🚜 Agricultor: até 200 kg CO₂/ano', escola: '📚 Escola: 30 kg CO₂/ano' };
        document.getElementById('resultCarbono').innerHTML = `🌎 ${msgs[tipo] || 'Redução significativa de CO₂'}`;
    });
    
    // Newsletter
    document.getElementById('formNewsletter')?.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input').value;
        if (email) alert(`📧 Obrigado, ${email}! Em breve você receberá materiais exclusivos.`);
        this.reset();
    });
    
    document.querySelectorAll('.btn-recurso').forEach(btn => btn.addEventListener('click', (e) => { e.preventDefault(); alert('📘 Material em breve! Cadastre-se na newsletter.'); }));
});