// 1. Seleção de Elementos
const btnAtacar = document.getElementById('player-attack-btn');
const btnReset = document.getElementById('reset-btn');
const barraVidaInimigo = document.getElementById('enemy-health');
const barraVidaJogador = document.getElementById('player-health');
const mensagens = document.getElementById('game-messages');
const musica = document.getElementById('MusicaFundo');

// Sprites
const playerSprite = document.getElementById('player-sprite');
const enemySprite = document.getElementById('enemy-sprite');

// 2. Variáveis de Estado (Vida)
let vidaInimigo = 100;
let vidaJogador = 100;

function ativarMusica() {
    musica.play().catch(error => {
        console.log("O autoplay foi bloqueado, a aguardar interação.");
    });
    // Remove o evento depois de tocar a primeira vez para não repetir esta lógica
    document.removeEventListener('click', ativarMusica);
}

// 3. Função de Ataque do Jogador
btnAtacar.addEventListener('click', () => {
    
    musica.play().catch(e => console.log("Aguardando interação para tocar som"));
    musica.loop = true; // Garante que a música não pare quando acabar
    musica.volume = 0.4; // Volume em 40% para não atrapalhar
    
    if (vidaInimigo > 0 && vidaJogador > 0) {
        // --- TURNO DO JOGADOR ---
        vidaInimigo -= 10;
        if (vidaInimigo < 0) vidaInimigo = 0;

        // Atualiza visual
        barraVidaInimigo.style.width = vidaInimigo + "%";
        mensagens.innerText = "Tu atacaste o Golem!";

        // Animação de ataque do jogador
        playerSprite.src = "sprites/player_attack.png";
        
        // Efeito no inimigo
        enemySprite.style.filter = "brightness(2)"; 

        setTimeout(() => {
            playerSprite.src = "sprites/player_idle.png";
            enemySprite.style.filter = "none";
            
            // Verifica se o Inimigo morreu
            if (vidaInimigo <= 0) {
                vitoria();
            } else {
                // Se o inimigo ainda estiver vivo, ele contra-ataca!
                btnAtacar.disabled = true; // Bloqueia o botão durante o turno da IA
                ataqueDoGolem();
            }
        }, 300);
    }
});

// 4. Função de Ataque do Golem (IA)
function ataqueDoGolem() {
    mensagens.innerText = "O Golem está a preparar um golpe...";

    setTimeout(() => {
        // Dano aleatório entre 5 e 15
        const danoGolem = Math.floor(Math.random() * 11) + 5;
        vidaJogador -= danoGolem;
        if (vidaJogador < 0) vidaJogador = 0;

        // Atualiza visual
        barraVidaJogador.style.width = vidaJogador + "%";
        mensagens.innerText = `O Golem atacou! Perdeste ${danoGolem} de vida.`;

        // Efeito visual no jogador (piscar vermelho)
        playerSprite.style.filter = "sepia(1) saturate(10) hue-rotate(-50deg)";
        
        setTimeout(() => {
            playerSprite.style.filter = "none";
            
            // Verifica se o Jogador morreu
            if (vidaJogador <= 0) {
                derrota();
            } else {
                btnAtacar.disabled = false; // Devolve o controlo ao jogador
            }
        }, 300);

    }, 1000); // O Golem espera 1 segundo antes de bater
}

// 5. Funções de Finalização
function vitoria() {
    mensagens.innerHTML = "<strong style='color: #2ecc71;'>VITÓRIA! O GOLEM FOI DESTRUÍDO!</strong>";
    finalizarPartida();
}

function derrota() {
    mensagens.innerHTML = "<strong style='color: #e74c3c;'>DERROTA! FOSTE ESMAGADO PELO GOLEM!</strong>";
    playerSprite.style.opacity = "0.5";
    finalizarPartida();
}

function finalizarPartida() {
    btnAtacar.style.display = "none";
    btnReset.style.display = "block";
}

// 6. Reiniciar o Jogo
btnReset.addEventListener('click', () => {
    // Reset de variáveis
    vidaInimigo = 100;
    vidaJogador = 100;

    // Reset de interface
    barraVidaInimigo.style.width = "100%";
    barraVidaJogador.style.width = "100%";
    mensagens.innerText = "";
    
    playerSprite.style.opacity = "1";
    playerSprite.src = "sprites/player_idle.png";
    
    btnAtacar.style.display = "block";
    btnAtacar.disabled = false;
    btnReset.style.display = "none";
});