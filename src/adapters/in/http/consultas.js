import { Router } from 'express';

export function crearRouterConsultas(consultas) {
  const router = Router();
  for (const [ruta, listar] of Object.entries(consultas)) {
    router.get(ruta, (_req, res) => res.json(listar()));
  }
  return router;
}
