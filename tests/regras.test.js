// tests/regras.test.js - testes automáticos das regras
import { test } from "node:test";
import assert from "node:assert/strict";
import * as regras from "../src/regras.js";

test("subtotal: 2 x R$ 12,00 + 1 x R$ 6,00 dá R$ 30,00", () => {
  assert.equal(regras.calcularSubtotal([1200, 600], [2, 1]), 3000);
});

test("bairro fora da área não tem taxa", () => {
  assert.equal(regras.calcularTaxa("Lua"), 0);
});

test("PRIMEIRA10 dá 10% só na primeira compra", () => {
  assert.equal(regras.calcularDesconto(3000, "PRIMEIRA10", true), 300);
  assert.equal(regras.calcularDesconto(3000, "PRIMEIRA10", false), 0);
});

test("horário: 11h aceita e 22h recusa", () => {
  assert.equal(regras.dentroDoHorario(11), true);
  assert.equal(regras.dentroDoHorario(22), false);
});

test("itens: 2 Acarajés + 1 Abará dão R$ 34,00", () => {
  assert.equal(regras.subtotalDosItens([
    { id: 1, qtd: 2 },
    { id: 2, qtd: 1 }
  ]), 3400);
});

test("1: pedido comum é aceito e dá R$ 46,00", () => {
  const pedido = {
    itens: [{ id: 1, qtd: 2 }, { id: 2, qtd: 1 }, { id: 6, qtd: 1 }],
    bairro: "Barra",
    hora: 12,
    primeiraCompra: false,
    cupom: "",
  };

  assert.equal(regras.motivoDaRecusa(pedido), "");
  assert.equal(regras.calcularTotal(pedido), 4600);
});

test("2: pedido com cupom na primeira compra", () => {
  const pedido = {
    itens: [{ id: 5, qtd: 2 }],
    bairro: "Rio Vermelho",
    hora: 19,
    primeiraCompra: true,
    cupom: "PRIMEIRA10",
  };

  assert.equal(regras.motivoDaRecusa(pedido), "");
  assert.equal(regras.calcularTotal(pedido), 3200);
});

test("3: pedido abaixo do mínimo é recusado", () => {
  const pedido = {
    itens: [{ id: 1, qtd: 1 }, { id: 6, qtd: 1 }],
    bairro: "Pituba",
    hora: 12,
    primeiraCompra: false,
    cupom: "",
  };

  assert.equal(regras.motivoDaRecusa(pedido), "abaixo do mínimo de R$ 30,00 em itens");
});

test("4: pedido às 22h é recusado", () => {
  const pedido = {
    itens: [{ id: 3, qtd: 1 }],
    bairro: "Itapuã",
    hora: 22,
    primeiraCompra: false,
    cupom: "",
  };

  assert.equal(regras.motivoDaRecusa(pedido), "pedidos só das 11h às 22h");
});

test("5: pedido em bairro não atendido é recusado", () => {
  const pedido = {
    itens: [{ id: 4, qtd: 1 }],
    bairro: "Liberdade",
    hora: 13,
    primeiraCompra: false,
    cupom: "",
  };

  assert.equal(regras.motivoDaRecusa(pedido), "não entregamos em Liberdade");
});
