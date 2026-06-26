import { prisma } from "../lib/prisma.js";
export async function listarJogos() {
  return prisma.plan.findMany({ orderBy: { price: "asc" } });
}
export async function buscarJogoPorId(id) {
  return prisma.plan.findUnique({ where: { id } });
}
export async function deletarJogos(id) {
  return prisma.plan.delete({ where: { id } });
}