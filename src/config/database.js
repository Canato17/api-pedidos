// Importa o mysql2
const mysql = require('mysql2');

// Carrega as variáveis de ambiente do arquivo .env
require('dotenv').config();

// Cria uma pool de conexões com o banco de dados
// Pool é melhor que uma conexão única porque gerencia várias conexões automaticamente
const pool = mysql.createPool({
    host: process.env.DB_HOST,        // Endereço do banco (localhost)
    user: process.env.DB_USER,        // Seu usuário (root)
    password: process.env.DB_PASSWORD, // Sua senha
    database: process.env.DB_NAME,     // Nome do banco (api_pedidos)
    waitForConnections: true,          // Espera por conexões disponíveis se todas estiverem ocupadas
    connectionLimit: 10,               // Número máximo de conexões simultâneas
    queueLimit: 0                       // Sem limite na fila de espera
});

// Converte a pool para usar Promises (async/await) em vez de callbacks
// Isso permite usar try/catch e um código mais limpo
const promisePool = pool.promise();

// Exporta a pool baseada em Promises para ser usada nos controllers
module.exports = promisePool;