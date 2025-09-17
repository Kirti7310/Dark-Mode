const toggleDark = document.getElementById('toggleDark');
const body = document.body;

toggleDark.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
});
