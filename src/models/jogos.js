// src/models/jogo.model.js
import { prisma } from "../lib/prisma.js";

export async function listarJogos() {
  return prisma.jogo.findMany({ orderBy: { price: "asc" } });
}

export async function buscarJogoPorId(id) {
  return prisma.jogo.findUnique({ where: { id } });
}

export async function criarJogo(data) {
  return prisma.jogo.create({ data });
}

export async function atualizarJogo(id, data) {
  return prisma.jogo.update({ where: { id }, data });
}

export async function deletarJogo(id) {
  return prisma.jogo.delete({ where: { id } });
}