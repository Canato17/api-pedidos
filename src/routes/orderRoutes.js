// ============================================
// ROTAS DE PEDIDOS - ORDEM CORRIGIDA
// ============================================

const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// ============================================
// PRIMEIRO: Rotas específicas (sem parâmetros)
// ============================================

// Rota de listar (MAIS ESPECÍFICA - deve vir primeiro)
router.get('/list', orderController.listOrders);

// ============================================
// DEPOIS: Rotas com parâmetros (:orderId)
// ============================================

// Criar pedido
router.post('/', orderController.createOrder);

// Buscar por ID (genérica - deve vir depois das específicas)
router.get('/:orderId', orderController.getOrderById);

// Atualizar
router.put('/:orderId', orderController.updateOrder);

// Deletar
router.delete('/:orderId', orderController.deleteOrder);

// ============================================
// EXPORTAR
// ============================================
module.exports = router;