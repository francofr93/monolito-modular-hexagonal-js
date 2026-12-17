import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { seSolapan } from '../../../domain/reserva.js';

/**
 * Adaptador didáctico para un solo proceso. La sección de lectura y escritura
 * síncrona evita intercalar operaciones dentro del proceso.
 * @returns {import('../../../application/ports/out/ReservationRepositoryPort.js').Reservas}
 */
export function crearReservasEnArchivo(ruta) {
  return {
    async insertarSiLibre(reserva) {
      let registros;
      try {
        registros = JSON.parse(readFileSync(ruta, 'utf8'));
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        registros = [];
      }
      if (registros.some(guardada => seSolapan(guardada, reserva))) return false;

      mkdirSync(dirname(ruta), { recursive: true });
      const temporal = ruta + '.tmp';
      writeFileSync(temporal, JSON.stringify([...registros, reserva], null, 2) + '\n', 'utf8');
      renameSync(temporal, ruta);
      return true;
    }
  };
}
