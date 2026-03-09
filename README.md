# API de Gerenciamento de Pedidos

API RESTful desenvolvida em Node.js para gerenciamento de pedidos, com integração ao MySQL.

## 🚀 Tecnologias

- Node.js
- Express
- MySQL
- Nodemon

## 📋 Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/order` | Criar um novo pedido |
| GET | `/order/:orderId` | Buscar pedido por ID |
| GET | `/order/list` | Listar todos os pedidos |
| PUT | `/order/:orderId` | Atualizar um pedido |
| DELETE | `/order/:orderId` | Deletar um pedido |

## 📦 Como executar

1. Clone o repositório
2. Instale as dependências:
   ``bash
   npm install




 ##  POST /order
{
    "numeroPedido": "v10089015vdb-01",
    "valorTotal": 10000,
    "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
    "items": [
        {
            "idItem": "2434",
            "quantidadeItem": 1,
            "valorItem": 1000
        }
    ]
}
