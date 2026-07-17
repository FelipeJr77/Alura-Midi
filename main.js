function tocaSom(idElementoAudio) {
    const elemento = document.querySelector(idElementoAudio)

    if (elemento && elemento.localName === 'audio') {
        elemento.play();  
    }

    else {
        console.log ('elemento não encontrado ou seletor inválido')
    }
}

const listaDeTecla = document.querySelectorAll('.tecla');

for (let contador = 0; contador < listaDeTecla.length; contador++) {

    const tecla = listaDeTecla[contador];
    const instrumento = tecla.classList[1];
    const idAudio = `#som_${instrumento}`;  //template string

    tecla.onclick = function () {
        tocaSom (idAudio);
    }

    tecla.onkeydown = function (event) { 
        if (event.code === 'Space' || event.code === 'Enter') {
            tecla.classList.add('ativa');
        }
    }
    
    tecla.onkeyup = function () {
        tecla.classList.remove('ativa');
    }
}

