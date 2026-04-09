const pantalla = document.getElementById('pantalla');

function agregar(valor) {
    pantalla.value += valor;
}

function limpiar() {
    pantalla.value = '';
}

function borrar() {
    pantalla.value = pantalla.value.slice(0, -1);
}

function calcular() {
    try {
        pantalla.value = eval(pantalla.value);
    } catch {
        pantalla.value = 'Error';
    }
}

function funcion(tipo) {
    let valor = Number(pantalla.value);

    switch (tipo) {
        case 'raiz':
            pantalla.value = Math.sqrt(valor);
            break;
        case 'potencia':
            pantalla.value = Math.pow(valor, 2);
            break;
        case 'sin':
            pantalla.value = Math.sin(valor);
            break;
        case 'cos':
            pantalla.value = Math.cos(valor);
            break;
        case 'tan':
            pantalla.value = Math.tan(valor);
            break;
    }
}

function constante(tipo) {
    if (tipo === 'pi') pantalla.value += Math.PI;
}