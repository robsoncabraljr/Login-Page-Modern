const container = document.getElementById('container');
const cadastrarBtn = document.getElementById('cadastrar');
const loginBtn = document.getElementById('login');

cadastrarBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});