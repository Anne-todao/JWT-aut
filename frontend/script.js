const loginForm = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');

const API_URL = 'http://localhost:3000';

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (data.auth) {
                localStorage.setItem('jwt-token', data.token);
                window.location.href = 'aluno.html';
            } else {
                if (loginMessage) loginMessage.textContent = data.message || 'Login falhou!';
            }
        } catch (error) {
            console.error('Erro no login:', error);
            if (loginMessage) loginMessage.textContent = 'Erro ao conectar ao servidor.';
        }
    });
}



