// ============================================
// CONTROLLER DE PEDIDOS - VERSÃO CORRIGIDA
// ============================================

const pool = require('../config/database');

// ============================================
// LISTAR TODOS OS PEDIDOS
// ============================================
async function listOrders(req, res) {
    console.log(' FUNÇÃO LISTORDES EXECUTANDO!');
    
    try {
        console.log(' Buscando pedidos no banco...');
        
        // Buscar todos os pedidos
        const [pedidos] = await pool.execute('SELECT * FROM Pedido');
        
        console.log(` Encontrados ${pedidos.length} pedidos`);
        
        // Se não houver pedidos, retorna array vazio
        if (pedidos.length === 0) {
            return res.status(200).json({
                success: true,
                message: 'Nenhum pedido encontrado',
                count: 0,
                data: []
            });
        }
        
        // Para cada pedido, buscar seus itens
        const pedidosComItens = [];
        
        for (const pedido of pedidos) {
            const [itens] = await pool.execute(
                'SELECT productId, quantity, price FROM Item WHERE orderId = ?',
                [pedido.orderId]
            );
            
            pedidosComItens.push({
                id: pedido.id,
                orderId: pedido.orderId,
                value: pedido.value,
                creationDate: pedido.creationDate,
                items: itens
            });
        }
        
        console.log(' Retornando pedidos com sucesso');
        
        res.status(200).json({
            success: true,
            count: pedidosComItens.length,
            data: pedidosComItens
        });
        
    } catch (error) {
        console.error(' Erro ao listar pedidos:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno ao listar pedidos',
            error: error.message
        });
    }
}

// ============================================
// CRIAR PEDIDO
// ============================================
async function createOrder(req, res) {
    try {
        console.log(' Criando pedido...');
        
        const { numeroPedido, valorTotal, dataCriacao, items } = req.body;
        
        // Validar dados
        if (!numeroPedido || !valorTotal || !dataCriacao || !items) {
            return res.status(400).json({
                success: false,
                message: 'Dados incompletos'
            });
        }
        
        const orderId = numeroPedido.replace('-01', '');
        
        // Inserir pedido
        await pool.execute(
            'INSERT INTO Pedido (orderId, value, creationDate) VALUES (?, ?, ?)',
            [orderId, valorTotal, new Date(dataCriacao)]
        );
        
        // Inserir itens
        for (const item of items) {
            await pool.execute(
                'INSERT INTO Item (orderId, productId, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, parseInt(item.idItem), item.quantidadeItem, item.valorItem]
            );
        }
        
        // Buscar o pedido criado
        const [pedido] = await pool.execute(
            'SELECT * FROM Pedido WHERE orderId = ?',
            [orderId]
        );
        
        const [itens] = await pool.execute(
            'SELECT * FROM Item WHERE orderId = ?',
            [orderId]
        );
        
        res.status(201).json({
            success: true,
            message: 'Pedido criado com sucesso!',
            data: {
                ...pedido[0],
                items: itens
            }
        });
        
    } catch (error) {
        console.error(' Erro ao criar pedido:', error);
        
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                success: false,
                message: 'Pedido já existe'
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Erro interno',
            error: error.message
        });
    }
}

// ============================================
// BUSCAR PEDIDO POR ID
// ============================================
async function getOrderById(req, res) {
    try {
        const { orderId } = req.params;
        
        console.log(` Buscando pedido: ${orderId}`);
        
        const [pedidos] = await pool.execute(
            'SELECT * FROM Pedido WHERE orderId = ?',
            [orderId]
        );
        
        if (pedidos.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Pedido não encontrado'
            });
        }
        
        const [itens] = await pool.execute(
            'SELECT productId, quantity, price FROM Item WHERE orderId = ?',
            [orderId]
        );
        
        res.status(200).json({
            success: true,
            data: {
                ...pedidos[0],
                items: itens
            }
        });
        
    } catch (error) {
        console.error(' Erro ao buscar pedido:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno',
            error: error.message
        });
    }
}

// ============================================
// ATUALIZAR PEDIDO
// ============================================
async function updateOrder(req, res) {
    try {
        const { orderId } = req.params;
        
        console.log(` Atualizando pedido: ${orderId}`);
        
        const { valorTotal, dataCriacao, items } = req.body;
        
        // Verificar se existe
        const [existe] = await pool.execute(
            'SELECT * FROM Pedido WHERE orderId = ?',
            [orderId]
        );
        
        if (existe.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Pedido não encontrado'
            });
        }
        
        // Atualizar pedido
        await pool.execute(
            'UPDATE Pedido SET value = ?, creationDate = ? WHERE orderId = ?',
            [valorTotal, new Date(dataCriacao), orderId]
        );
        
        // Deletar itens antigos
        await pool.execute('DELETE FROM Item WHERE orderId = ?', [orderId]);
        
        // Inserir novos itens
        for (const item of items) {
            await pool.execute(
                'INSERT INTO Item (orderId, productId, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, parseInt(item.idItem), item.quantidadeItem, item.valorItem]
            );
        }
        
        res.status(200).json({
            success: true,
            message: 'Pedido atualizado com sucesso!'
        });
        
    } catch (error) {
        console.error(' Erro ao atualizar:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno',
            error: error.message
        });
    }
}

// ============================================
// DELETAR PEDIDO
// ============================================
async function deleteOrder(req, res) {
    try {
        const { orderId } = req.params;
        
        console.log(` Deletando pedido: ${orderId}`);
        
        // Verificar se existe
        const [existe] = await pool.execute(
            'SELECT * FROM Pedido WHERE orderId = ?',
            [orderId]
        );
        
        if (existe.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Pedido não encontrado'
            });
        }
        
        // Deletar (itens deletam automaticamente pelo CASCADE)
        await pool.execute('DELETE FROM Pedido WHERE orderId = ?', [orderId]);
        
        res.status(200).json({
            success: true,
            message: 'Pedido deletado com sucesso!'
        });
        
    } catch (error) {
        console.error(' Erro ao deletar:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno',
            error: error.message
        });
    }
}

// ============================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================
module.exports = {
    createOrder,
    getOrderById,
    listOrders,  
    updateOrder,
    deleteOrder
};