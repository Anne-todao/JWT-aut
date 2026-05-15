const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());

app.use(express.static(path.join(__dirname, '../frontEnd')));

const SEGREDO = 'minha_chave_super_secreta_123';

const usuarioCadastrado = {
    id: 1,
    username: 'Anne',
    password: '0102'
};

app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username === usuarioCadastrado.username && password === usuarioCadastrado.password) {
        const payload = { userId: usuarioCadastrado.id };
        const token = jwt.sign(payload, SEGREDO, { expiresIn: '1h' });
        return res.json({ auth: true, token: token });
    }

    return res.status(401).json({ auth: false, message: 'Credenciais inválidas' });
});
function verificarToken(req, res, next) {
     const authHeader = req.headers['authorization'];

     const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Acesso negado. Token não fornecido.' });
    }

    jwt.verify(token, SEGREDO, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: 'Token inválido.' });
        }
        req.userId = decoded.userId;
        next();
    });
}

    app.get('/dados-protegidos', verificarToken, (req, res) => {
        res.json({ 
            message: 'Este é um dado protegido.', 
            userId: req.userId 
        });
    });
app.listen(3000, () => {
    console.log('Servidor rodando na porta http://localhost:3000');
});