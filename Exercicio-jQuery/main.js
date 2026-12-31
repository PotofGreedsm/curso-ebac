$(document).ready(function () {

    // Captura o envio do formulário
    $('#form-tarefa').on('submit', function (evento) {

        evento.preventDefault();

        // Captura o texto digitado
        const nomeTarefa = $('#nome-tarefa').val().trim();

        // Verifica se o campo está preenchido
        if (nomeTarefa === '') {
            return;
        }

        // Cria um novo item na lista
        const novaTarefa = $('<li></li>').text(nomeTarefa);

        // Adiciona a tarefa dentro da lista
        $('#lista-tarefas').append(novaTarefa);

        // Limpa o campo de preenchimento
        $('#nome-tarefa').val('');

    });


    // Controla o clique nas tarefas
    $('#lista-tarefas').on('click', 'li', function () {

        $(this).toggleClass('concluida');

    });

});