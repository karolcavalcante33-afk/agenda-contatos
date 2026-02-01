const form = document.getElementById('form-contato');
const tabelaCorpo = document.querySelector('#tabela-contatos tbody');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o comportamento padrão de recarregar a página

    const inputNome = document.getElementById('nome');
    const inputTelefone = document.getElementById('telefone');

    // Cria os elementos da nova linha
    const novaLinha = document.createElement('tr');
    
    novaLinha.innerHTML = `
        <td>${inputNome.value}</td>
        <td>${inputTelefone.value}</td>
    `;

    // Adiciona a linha ao corpo da tabela
    tabelaCorpo.appendChild(novaLinha);

    // Limpa os campos de entrada e foca no nome novamente
    inputNome.value = '';
    inputTelefone.value = '';
    inputNome.focus();
});