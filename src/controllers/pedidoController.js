
// src/controllers/pedidoController.js
// Lê a requisição, chama o serviço e responde

import * as servico from "../services/pedidoService.js";

// POST /pedidos
export async function criar(req, res) {
    const pedido = await servico.criarPedido(req.body ?? {});
    res.status(201).json(pedido);
}

// GET /pedidos/7
export async function buscar(req, res) {
    const pedido = await servico.buscarPedido(Number(req.params.id));
    res.json(pedido);
}

// PATCH /pedidos/7/status
export async function mudarStatus(req, res) {
    const { status } = req.body ?? {};
    const pedido = await servico.mudarStatus(Number(req.params.id), status);
    res.json(pedido);
}
