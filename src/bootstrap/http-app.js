import express from 'express';

function manejarError(error, _req, res, next) {
  if (res.headersSent) return next(error);
  if (error?.type === 'entity.too.large') return res.status(413).json({ error: 'CUERPO_DEMASIADO_GRANDE' });
  if (error?.type === 'entity.parse.failed') return res.status(400).json({ error: 'JSON_INVALIDO' });
  return res.status(500).json({ error: 'ERROR_INTERNO' });
}

export function crearAppHttp(rutas) {
  const app = express();
  app.use(express.json({ limit: '8kb' }));
  app.use(rutas);
  app.use((_req, res) => res.status(404).json({ error: 'RUTA_NO_ENCONTRADA' }));
  app.use(manejarError);
  return app;
}
