//encontrar o botão add tarefa

const btnAddTarefa = document.querySelector('.app__button--add-task')
const formAdicionarTarefa = document.querySelector('.app__form-add-task')
const areaDeTexto = document.querySelector('.app__form-textarea')
const ulTarefas = document.querySelector('.app__section-task-list')
const paragrafoDescriçãoTarefa = document.querySelector('.app__section-active-task-description')

const btnRemoverTarefaConcluida =  document.querySelector('#btn-remover-concluidas')
const btnRemoverTodasAsTarefas =  document.querySelector('#btn-remover-todas')

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || []
let tarefaSelecionada = null
let liTarefaSelecionada = null


function editarTarefas () {
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
}

function criarElementoTarefa(tarefa) {
    const li = document.createElement('li');
    li.classList.add('app__section-task-list-item');

    const svg = document.createElement('svg');
    svg.innerHTML = `
    
        <svg class="app__section-task-icon-status" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="#FFF"></circle>
            <path d="M9 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z" fill="#01080E"></path>
        </svg>`

    const paragrafo = document.createElement('p');
    paragrafo.classList.add('app__section-task-list-item-description')
    paragrafo.textContent = tarefa.descricao

    const botao = document.createElement('button')
    botao.classList.add('app_button-edit')

    botao.onclick = () => {
        const novaTarefa = prompt('qual é o nome da nova tarefa?')
        if (novaTarefa === null || novaTarefa === '') {
            return
        }
        paragrafo.textContent = novaTarefa
        tarefa.descricao = novaTarefa
        editarTarefas()
    }

    const imagemBotao = document.createElement('img')
    imagemBotao.setAttribute('src', '/imagens/edit.png')
    botao.append(imagemBotao)

    li.append(svg, paragrafo, botao)
    //se a tarefa estiver completa, adiciona ao li a classe e o botao é desabilitado
    if (tarefa.completa) {
        li.classList.add('app__section-task-list-item-complete')
        botao.setAttribute('disabled', true)
    } else {
        li.onclick = () => {
              //apagar cada elemento com essa classe (ex: cliquei em uma outra classe, a antiga será apagada)
            document.querySelectorAll('.app__section-task-list-item-active')
            .forEach(elemento => {
                elemento.classList.remove('app__section-task-list-item-active')
            })
            //ao selecionar a tarefa que já está selecionada pela 2 vez, ela some do "em andamento"
            if (tarefaSelecionada === tarefa) {
                paragrafoDescriçãoTarefa.textContent = ''
                tarefaSelecionada = null
                liTarefaSelecionada = null
                return
            }
            
            tarefaSelecionada = tarefa
            liTarefaSelecionada = li
            //coloca a tarefa clicada na parte "em andamento"
            paragrafoDescriçãoTarefa.textContent = tarefa.descricao
            //adiciona a classe ao elemento clicado mais recentemente (seleciona ele)
            li.classList.add('app__section-task-list-item-active')
        }
    }


    return li
}


btnAddTarefa.addEventListener('click', () => {
    formAdicionarTarefa.classList.toggle('hidden')
})

formAdicionarTarefa.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const tarefa = {
        descricao: areaDeTexto.value 

    }
    tarefas.push(tarefa)
    const elementoTarefa = criarElementoTarefa(tarefa)
    ulTarefas.append(elementoTarefa)
    editarTarefas()
    areaDeTexto.value = ''
    formAdicionarTarefa.classList.add('hidden')
})

tarefas.forEach(tarefa => {
    const elementoTarefa =criarElementoTarefa(tarefa)
    ulTarefas.append(elementoTarefa)
});

//ao finalizar o tempo da tarefa
document.addEventListener('tempoFocoFinalizado', () => {
    //o item terá a classe de ativado removida e será adicionada a classe de completo,
    //assim, desativando o botão, ou seja, não poderá mais ser selecionado
    if (tarefaSelecionada && liTarefaSelecionada) {
        liTarefaSelecionada.classList.remove('app__section-task-list-item-active')
        liTarefaSelecionada.classList.add('app__section-task-list-item-complete')
        liTarefaSelecionada.querySelector('button').setAttribute('disabled', true)
        tarefaSelecionada.completa = true 
        //atualiza a localStorage
        editarTarefas()
    }
})
    //eliminar as tarefas completas
    const removerTarefa = (somenteCompletas) => {
        //é somente completas? então é essa classe, se não , é de todas
        const seletor = somenteCompletas ? '.app__section-task-list-item-complete' : ".app__section-task-list-item  "
        document.querySelectorAll(seletor).forEach(elemento => {
            elemento.remove()
        })
        //é somente completas? se não, apague tudo 
        tarefas = somenteCompletas ? tarefas.filter(tarefa => !tarefa.completa) : []
        editarTarefas()
    }
    
    btnRemoverTarefaConcluida.onclick = () => removerTarefa(true);
    btnRemoverTodasAsTarefas.onclick = () => removerTarefa(false);