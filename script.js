const avanca = document.querySelectorAll('.btn-proximo');

avanca.forEach(button => {
    button.addEventListener('click', (e) => {
        const atual = document.querySelector('.passo.ativo');
        const proximoPasso = 'passo-' + e.target.getAttribute('data-proximo');

        atual.classList.remove('ativo');
        document.getElementById(proximoPasso).classList.add('ativo');
    });
});