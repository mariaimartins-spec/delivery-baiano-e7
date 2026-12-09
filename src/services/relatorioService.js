// src/services/relatorioService.js - os pedidos viram uma planilha CSV
import * as repositorio from "../repositories/pedidoPgRepository.js";

// Texto com ; ou aspas vai entre aspas, e a aspa de dentro dobra
function campo(valor) {
  const texto = String(valor ?? "");
  if (texto.includes(";") || texto.includes('"') || texto.includes("\n")) {
    return `"${texto.replaceAll('"', '""')}"`;
  }
  return texto;
}

// 2026-11-18T11:40:00.000Z vira 18/11/2026 08:40
function dataBr(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const dia = d.toLocaleDateString("pt-BR");
  const hora = d.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${dia} ${hora}`;
}

// 4600 vira 46,00
function reaisCsv(centavos) {
  return (centavos / 100).toFixed(2).replace(".", ",");
}

export function gerarCsv(pedidos) {
  const linhas = ["id;data;cliente;bairro;total;status"];
  for (const p of pedidos) {
    const colunas = [
      p.id,
      dataBr(p.criadoEm),
      p.cliente,
      p.bairro,
      reaisCsv(p.total),
      p.status ?? "recebido",
    ];
    linhas.push(colunas.map(campo).join(";"));
  }
  return "\uFEFF" + linhas.join("\n") + "\n"; // BOM: o Excel lÃª os acentos
}

export async function pedidosCsv() {
  return gerarCsv(await repositorio.listar());
}

