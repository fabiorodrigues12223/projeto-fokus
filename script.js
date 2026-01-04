const html = document.querySelector('html');
const focoBtn = document.querySelector('.app__card-button--foco');
const curtoBtn = document.querySelector('.app__card-button--curto');
const longoBtn = document.querySelector('.app__card-button--longo');
const banner = document.querySelector('.app__image');
const titulo = document.querySelector('.app__title');
const botoes = document.querySelectorAll('.app__card-button');
const startPauseBtn = document.querySelector('#start-pause');
const startOrPause = document.querySelector('#start-pause span');
const imagemPause = document.querySelector('.app__card-primary-butto-icon');
const tempoNaTela = document.getElementById('timer')

let estaTocando = false;
const musicaFocoInput = document.getElementById('alternar-musica');
const musica = new Audio('/luna-rise-part-one.mp3');
const musicaStart = new Audio('./play.wav');
const musicaPausa = new Audio('./pause.mp3');
const tempoFim = new Audio('./beep.mp3');

let tempoDecorridoEmSegundos = 1500 ;
let intervaloId = null;


musica.loop = true;



startPauseBtn.addEventListener('click', () => {
    if (estaTocando === false) {
        musicaStart.play()
        estaTocando = true
    } else {
        musicaPausa.play()
        estaTocando = false
    }
})


musicaFocoInput.addEventListener('change', () => {
    if(musica.paused) {
        musica.play()
    } else {
            musica.pause()
        }
})

focoBtn.addEventListener('click', () => {
    alterarContexto('foco')
    focoBtn.classList.add('active')
    tempoDecorridoEmSegundos = 1500;
    mostrarTempoNaTela()
})

curtoBtn.addEventListener('click', () => {
    alterarContexto('descanso-curto')
    curtoBtn.classList.add('active')
    tempoDecorridoEmSegundos = 300;
    mostrarTempoNaTela()
})

longoBtn.addEventListener('click', () => {
    alterarContexto('descanso-longo')
    longoBtn.classList.add('active')
    tempoDecorridoEmSegundos = 900;
    mostrarTempoNaTela()
})

function alterarContexto (contexto) {
    botoes.forEach(function(contexto) {
        contexto.classList.remove('active')
    })
    html.setAttribute('data-contexto' , contexto)
    banner.setAttribute('src' , `./${contexto}.png`)
    switch(contexto) {
        case 'foco':
            titulo.innerHTML = `Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>`
                break;
                case'descanso-curto':
                titulo.innerHTML = `Que tal dar uma respirada?<br>
                <strong class="app__title-strong">Faça uma pausa curta!</strong>`
                break;
                case'descanso-longo':
                titulo.innerHTML = `Hora de voltar à superfície.<br>
                <strong class="app__title-strong">Faça uma pausa longa.</strong>`
                default:
                    break;
    }
}

const contagemRegressiva = () => {
    if(tempoDecorridoEmSegundos <= 0) {
         //tempoFim.play()
        alert('O tempo se esgotou!')
        zerar() 
        return
    }
    tempoDecorridoEmSegundos -= 1
    mostrarTempoNaTela()

    
}

startPauseBtn.addEventListener('click' , iniciarePausar)

function iniciarePausar() {
    if (intervaloId) {
        zerar()
        return
    }
    intervaloId = setInterval(contagemRegressiva, 1000)

    startOrPause.textContent = 'Pausar'
    imagemPause.setAttribute('src', './pause.png')
}

function zerar() {
    clearInterval(intervaloId)
    startOrPause.textContent = 'Começar'
    imagemPause.setAttribute('src', './play_arrow.png')
    intervaloId = null
}

function mostrarTempoNaTela() {
    const tempo = new Date(tempoDecorridoEmSegundos * 1000);
    const tempoFormatado = tempo.toLocaleTimeString('pt-br',{minute: '2-digit' , second: '2-digit'} )
    tempoNaTela.innerHTML = `${tempoFormatado}`
    
}

mostrarTempoNaTela()