import { Router } from 'express';
import { ErrorReserva } from '../../../domain/reserva.js';

const estados = { SOLAPAMIENTO: 409, SALA_NO_DISPONIBLE: 404, USUARIO_NO_ACTIVO: 403 };

/** @param {import('../../../application/ports/in/ReservarPort.js').Reservar} reservar */
export function crearHttpReservas(reservar) {
  const router = Router();
  router.post('/', async (req, res, next) => {
    const solicitud = req.body;
    if (!solicitud || typeof solicitud !== 'object' || Array.isArray(solicitud)) {
      res.status(400).json({ error: 'JSON_INVALIDO' });
      return;
    }
    try {
      const { usuarioId, salaId, desde, hasta } = solicitud;
      res.status(201).json(await reservar({ usuarioId, salaId, desde, hasta }));
    } catch (error) {
      if (error instanceof ErrorReserva) {
        res.status(estados[error.codigo] ?? 400).json({ error: error.codigo, mensaje: error.message });
        return;
      }
      next(error);
    }
  });
  return router;
}
