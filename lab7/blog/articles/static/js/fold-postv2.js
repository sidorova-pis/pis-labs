document.querySelectorAll('.fold-button').forEach(btn => {
    btn.addEventListener('click', e => {
        e.preventDefault();
        btn.closest('.one-post').classList.toggle('folded');
        btn.textContent = btn.closest('.one-post').classList.contains('folded') ? 'развернуть' : 'свернуть';
    });
});