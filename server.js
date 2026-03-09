// ============================================
// SERVIDOR DA API DE PEDIDOS
// ============================================

// IMPORTAÇÕES
const express = require('express');
require('dotenv').config();

//  IMPORTAR AS ROTAS 
const orderRoutes = require('./src/routes/orderRoutes');

//  CRIAÇÃO DO APP
const app = express();

// DEFINIÇÃO DA PORTA
const PORT = process.env.PORT || 3000;

// MIDDLEWARES
app.use(express.json()); // Permite receber JSON no body das requisições

// ROTAS DA API - 
app.use('/order', orderRoutes); // Todas as rotas de pedido começam com /order

// ROTA DE TESTE
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: ' API de Pedidos está funcionando!',
        endpoints: {
            criarPedido: 'POST /order',
            buscarPedido: 'GET /order/:orderId',
            listarPedidos: 'GET /order/list', 
            atualizarPedido: 'PUT /order/:orderId',
            deletarPedido: 'DELETE /order/:orderId'
        },
        timestamp: new Date().toISOString()
    });
});

// ROTA DE HEALTH CHECK
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        uptime: process.uptime(),
        timestamp: Date.now()
    });
});

// TRATAMENTO DE ERROS 404 (Rota não encontrada)
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Rota não encontrada'
    });
});

// TRATAMENTO DE ERROS GLOBAL
app.use((err, req, res, next) => {
    console.error(' Erro global:', err.stack);
    res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? err.message : {}
    });
});

// INICIALIZAÇÃO DO SERVIDOR
const server = app.listen(PORT, () => {
    console.log('\n ==================================');
    console.log(`   Servidor rodando na porta ${PORT}`);
    console.log(`   Acesse: http://localhost:${PORT}`);
    console.log(`   Health check: http://localhost:${PORT}/health`);
    console.log(`   Endpoints disponíveis:`);
    console.log(`   POST   http://localhost:${PORT}/order`);
    console.log(`   GET    http://localhost:${PORT}/order/v10089016vdb`);
    console.log(`   GET    http://localhost:${PORT}/order/list`);
    console.log(`   PUT    http://localhost:${PORT}/order/v10089016vdb`);
    console.log(`   DELETE http://localhost:${PORT}/order/v10089016vdb`);
    console.log(' ==================================\n');
});

// TRATAMENTO DE ERROS DO PROCESSO
process.on('uncaughtException', (error) => {
    console.error(' Erro não capturado:', error);
    process.exit(1);
});

process.on('unhandledRejection', (error) => {
    console.error(' Promise rejeitada não tratada:', error);
    process.exit(1);
});

// EXPORTA O SERVIDOR
module.exports = server;