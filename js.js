// Classe para gerenciar o jogo
class ClashRoyaleGame {
    constructor() {
        this.elixir = 10;
        this.maxElixir = 10;
        this.elixirCounter = document.getElementById('elixirCounter');
        this.isRecovering = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupScrollEffects();
    }

    // Configurar event listeners
    setupEventListeners() {
        // Botão de iniciar batalha
        document.getElementById('startBattleBtn').addEventListener('click', () => {
            this.startBattle();
        });

        // Botão de resetar elixir
        document.getElementById('resetElixirBtn').addEventListener('click', () => {
            this.resetElixir();
        });

        // Seletores de tropa
        document.querySelectorAll('.troop').forEach(troop => {
            troop.addEventListener('click', () => {
                const cost = parseInt(troop.getAttribute('data-cost'));
                this.useElixir(cost, troop);
            });
        });

        // Menu mobile
        document.getElementById('mobileMenu').addEventListener('click', () => {
            this.toggleMobileMenu();
        });

        // Scroll suave para links de navegação
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    // Fechar menu mobile se estiver aberto
                    document.querySelector('.nav-links').classList.remove('active');
                }
            });
        });
    }

    // Efeitos de scroll
    setupScrollEffects() {
        // Header com efeito de parallax
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.backgroundColor = 'rgba(58, 74, 35, 0.98)';
            } else {
                header.style.backgroundColor = 'rgba(58, 74, 35, 0.95)';
            }

            // Ativar animação nas seções quando entrarem na viewport
            this.animateOnScroll();
        });
    }

    // Animar elementos quando entrarem na viewport
    animateOnScroll() {
        const sections = document.querySelectorAll('.section');
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight * 0.75) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    }

    // Usar elixir para colocar tropa
    useElixir(cost, troopElement) {
        if (this.elixir >= cost) {
            // Gastar elixir
            this.elixir -= cost;
            this.updateElixirDisplay();
            
            // Efeito visual na tropa selecionada
            this.animateTroopSelection(troopElement);
            
            // Iniciar recuperação de elixir se necessário
            if (!this.isRecovering && this.elixir < this.maxElixir) {
                this.startElixirRecovery();
            }
        } else {
            this.showInsufficientElixir();
        }
    }

    // Atualizar display do elixir
    updateElixirDisplay() {
        this.elixirCounter.textContent = this.elixir;
        
        // Mudar cor baseado na quantidade de elixir
        if (this.elixir < 3) {
            this.elixirCounter.style.color = '#FF6B6B';
        } else if (this.elixir < 6) {
            this.elixirCounter.style.color = '#FFA500';
        } else {
            this.elixirCounter.style.color = '#FFD700';
        }
        
        // Efeito de animação
        this.elixirCounter.style.transform = 'scale(1.2)';
        setTimeout(() => {
            this.elixirCounter.style.transform = 'scale(1)';
        }, 200);
    }

    // Animação de seleção de tropa
    animateTroopSelection(troopElement) {
        // Remover classe active de todas as tropas
        document.querySelectorAll('.troop').forEach(t => {
            t.classList.remove('active');
        });
        
        // Adicionar classe active na tropa clicada
        troopElement.classList.add('active');
        
        // Remover após um tempo
        setTimeout(() => {
            troopElement.classList.remove('active');
        }, 1000);
    }

    // Iniciar recuperação de elixir
    startElixirRecovery() {
        this.isRecovering = true;
        
        const recoveryInterval = setInterval(() => {
            if (this.elixir < this.maxElixir) {
                this.elixir++;
                this.updateElixirDisplay();
            } else {
                clearInterval(recoveryInterval);
                this.isRecovering = false;
            }
        }, 1000);
    }

    // Resetar elixir
    resetElixir() {
        this.elixir = this.maxElixir;
        this.updateElixirDisplay();
        this.isRecovering = false;
    }

    // Mostrar mensagem de elixir insuficiente
    showInsufficientElixir() {
        this.elixirCounter.style.color = '#FF0000';
        this.elixirCounter.style.transform = 'scale(1.3)';
        
        setTimeout(() => {
            this.updateElixirDisplay();
        }, 300);
        
        // Criar mensagem flutuante
        const message = document.createElement('div');
        message.textContent = 'Elixir insuficiente!';
        message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 107, 107, 0.9);
            color: white;
            padding: 10px 20px;
            border-radius: 5px;
            z-index: 10000;
            font-weight: bold;
        `;
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            document.body.removeChild(message);
        }, 1500);
    }

    // Iniciar batalha
    startBattle() {
        // Efeito visual no botão
        const button = document.getElementById('startBattleBtn');
        button.textContent = 'Batalha Iniciada!';
        button.style.background = 'var(--verde-claro)';
        
        // Criar efeito de explosão
        this.createBattleEffect();
        
        // Restaurar botão após um tempo
        setTimeout(() => {
            button.textContent = 'Iniciar Batalha';
            button.style.background = '';
        }, 2000);
    }

    // Criar efeito visual de batalha
    createBattleEffect() {
        const effects = ['⚔️', '🔥', '💥', '✨', '🌟'];
        const heroSection = document.querySelector('.hero');
        
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const effect = document.createElement('div');
                effect.textContent = effects[Math.floor(Math.random() * effects.length)];
                effect.style.cssText = `
                    position: absolute;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    font-size: ${Math.random() * 20 + 20}px;
                    opacity: ${Math.random() * 0.5 + 0.5};
                    pointer-events: none;
                    z-index: 100;
                    animation: floatUp ${Math.random() * 1 + 1}s ease-out forwards;
                `;
                
                // Adicionar estilo de animação se não existir
                if (!document.getElementById('floatAnimation')) {
                    const style = document.createElement('style');
                    style.id = 'floatAnimation';
                    style.textContent = `
                        @keyframes floatUp {
                            to {
                                transform: translateY(-100px) rotate(${Math.random() * 360}deg);
                                opacity: 0;
                            }
                        }
                    `;
                    document.head.appendChild(style);
                }
                
                heroSection.appendChild(effect);
                
                // Remover após animação
                setTimeout(() => {
                    if (effect.parentNode) {
                        effect.parentNode.removeChild(effect);
                    }
                }, 2000);
            }, i * 100);
        }
    }

    // Alternar menu mobile
    toggleMobileMenu() {
        const navLinks = document.querySelector('.nav-links');
        navLinks.classList.toggle('active');
        
        const mobileMenu = document.getElementById('mobileMenu');
        mobileMenu.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    }
}

// Inicializar o jogo quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new ClashRoyaleGame();
    
    // Configurar animação inicial das seções
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Trigger inicial para animação
    setTimeout(() => {
        window.dispatchEvent(new Event('scroll'));
    }, 100);
});