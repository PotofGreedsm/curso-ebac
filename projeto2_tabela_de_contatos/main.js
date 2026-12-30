const form = document.getElementById('form-contato');

const inputNome = document.getElementById('nome-contato');

const inputTelefone = document.getElementById('telefone-contato');

const corpoTabela = document.getElementById('corpo-tabela');

let contatos = [];

form.addEventListener('submit', function(e) {

    e.preventDefault();

    const nome = inputNome.value.trim();
    const telefone = inputTelefone.value.trim();

    if (nome === '' || telefone === '') {
        alert('Preencha todos os campos!');
        return;
    }

    const contatoExistente = contatos.some(function(contato) {
        return contato.nome.toLowerCase() === nome.toLowerCase();
    });

    if (contatoExistente) {
        alert('Este contato já está cadastrado!');
        return;
    }

    const novoContato = {
        nome: nome,
        telefone: telefone
    };

    contatos.push(novoContato);

    const novaLinha = document.createElement('tr');

    const colunaNome = document.createElement('td');
    colunaNome.textContent = novoContato.nome;

    const colunaTelefone = document.createElement('td');
    colunaTelefone.textContent = novoContato.telefone;

    novaLinha.appendChild(colunaNome);
    novaLinha.appendChild(colunaTelefone);

    corpoTabela.appendChild(novaLinha);

    inputNome.value = '';
    inputTelefone.value = '';

    inputNome.focus();

});