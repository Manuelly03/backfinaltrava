// src/controllers/jogo.controller.js
import * as JogoModel from "../models/jogos.js";

// GET /api/jogos
export async function listar(req, res) {
  const jogos = await JogoModel.listarJogos();
  return res.json(jogos);
}

// GET /api/jogos/:id
export async function buscar(req, res) {
  const id = req.params.id;
  const jogo = await JogoModel.buscarJogoPorId(id);
  if (!jogo) {
    return res.status(404).json({ error: "Jogo não encontrado." });
  }
  return res.json(jogo);
}

// POST /api/jogos
export async function criar(req, res) {
  const { name, price } = req.body;

  if (!name || price == null) {
    return res.status(400).json({ error: "Todos os campos são obrigatórios." });
  }

  const jogo = await JogoModel.criarJogo({
    name,
    price,
  });
  return res.status(201).json(jogo);
}

// PUT /api/jogos/:id
export async function atualizar(req, res) {
  const id = req.params.id;
  const { name, price } = req.body;

  const jogo = await JogoModel.buscarJogoPorId(id);
  if (!jogo) {
    return res.status(404).json({ error: "Jogo não encontrado." });
  }

  const atualizado = await JogoModel.atualizarJogo(id, {
    name,
    price,
  });
  return res.json(atualizado);
}

// DELETE /api/jogos/:id
export async function deletar(req, res) {
  const id = req.params.id;

  const jogo = await JogoModel.buscarJogoPorId(id);
  if (!jogo) {
    return res.status(404).json({ error: "Jogo não encontrado." });
  }

  await JogoModel.deletarJogo(id);
  return res.status(204).send();
}
