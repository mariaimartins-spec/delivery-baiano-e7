// tests/api.test.js - testes automáticos da API
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import app from "../src/app.js";
import { SEGREDO_JWT } from "../src/config/auth.js";
import { readFileSync } from "node:fs";
import pool from "../src/db.js";

let servidor;

before(() => new Promise((pronto) => {
  servidor = app.listen(0, pronto);
}));

after(async () => {
  servidor.close();
  await pool.end();
});
function url(caminho) {
  return `http://localhost:${servidor.address().port}${caminho}`;
}

function tokenDe(perfil) {
  return jwt.sign({ id: 999, perfil }, SEGREDO_JWT, { expiresIn: "5m" });
}

test("GET /produtos responde 200 com a lista do cardápio", async () => {
  const resposta = await fetch(url("/produtos"));
  assert.equal(resposta.status, 200);

  const pratos = await resposta.json();
  assert.ok(Array.isArray(pratos), "a resposta precisa ser uma lista");
});

test("rota que não existe responde 404", async () => {
  const resposta = await fetch(url("/rota-que-nao-existe"));
  assert.equal(resposta.status, 404);
});

test("POST /pedidos sem token responde 401", async () => {
  const resposta = await fetch(url("/pedidos"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });

  assert.equal(resposta.status, 401);
});

test("token adulterado responde 401", async () => {
  const resposta = await fetch(url("/auth/eu"), {
    headers: { Authorization: `Bearer ${tokenDe("cliente")}x` },
  });

  assert.equal(resposta.status, 401);
});

test("cliente pedindo a fila da cozinha responde 403", async () => {
  const resposta = await fetch(url("/pedidos"), {
    headers: { Authorization: `Bearer ${tokenDe("cliente")}` },
  });

  assert.equal(resposta.status, 403);
});

test("cadastro sem aceitar a privacidade responde 400", async () => {
  const cadastro = {
    nome: "Teste Silva",
    email: `teste${Date.now()}@exemplo.com`,
    telefone: "71999990000",
    senha: "segredo123",
  };

  const resposta = await fetch(url("/auth/cadastro"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cadastro),
  });

  assert.equal(resposta.status, 400);
});
test("GET /saude diz a versão e se o banco responde", async () => {
  const resposta = await fetch(url("/saude"));
  const corpo = await resposta.json();
  const pacote = JSON.parse(readFileSync("package.json", "utf8"));

  assert.equal(corpo.versao, pacote.version);

  // banco ok: 200; banco fora do ar: 503.
  assert.equal(resposta.status, corpo.banco === "ok" ? 200 : 503);
});
