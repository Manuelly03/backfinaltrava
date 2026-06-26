import { Router } from "express";
import * as JogoController from "../controllers/jogo.js";
{/*import { requireAuth } from "../middleware/auth.js";*/}

const router = Router();

router.get("/", JogoController.listar);
router.get("/:id", JogoController.buscar);
router.post("/", JogoController.criar);
router.put("/:id", JogoController.atualizar);
router.delete("/:id", JogoController.deletar);

export default router;