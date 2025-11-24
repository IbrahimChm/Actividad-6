$(document).ready(function() {

    // Botón para ocultar/mostrar lista
    $('#toggleLista').click(function() {
        $('#miLista').toggle(); // alterna visibilidad
        $(this).text( $('#miLista').is(':visible') ? 'Ocultar lista' : 'Mostrar lista');
    });

    // Botón para añadir elementos con texto personalizado
    $('#addElemento').click(function() {
        const texto = prompt("Ingresa el texto del nuevo elemento:");
        if (texto && texto.trim() !== "") { // Verifica que no esté vacío
            $('#miLista').append('<li>' + texto + '</li>');
        }
    });

    // Botón para eliminar el último elemento
    $('#removeElemento').click(function() {
        $('#miLista li:last').remove();
    });

    // Inicializar plugin Bootstrap Tooltip
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(el => new bootstrap.Tooltip(el));
});
