import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'; // 1. Importe o cors
import pool from './config/database'; 

import clienteRouter from './routers/routerCliente'; 

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3040; // Atenção aqui!

app.use(cors()); // 2. Adicione esta linha logo após criar o app
app.use(express.json()); 

app.get('/ping', (req, res) => {
    res.json({ mensagem: 'Servidor da Fortio operando 100%!' });
});

app.use('/api/v1', clienteRouter);

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});