import { seSolapan } from '../../../domain/reserva.js';

/** @returns {import('../../../application/ports/out/ReservationRepositoryPort.js').Reservas} */
export function crearReservasEnMemoria() {
  const reservas = [];
  return {
    async insertarSiLibre(reserva) {
      if (reservas.some(guardada => seSolapan(guardada, reserva))) return false;
      reservas.push(reserva);
      return true;
    }
  };
}
