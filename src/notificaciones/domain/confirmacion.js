/** @typedef {{id: string, usuarioId: string, salaId: string}} DatosConfirmacion */
/** @typedef {{id: string, tipo: 'RESERVA_CONFIRMADA', reservaId: string, usuarioId: string, salaId: string}} Confirmacion */
/** @param {DatosConfirmacion} reserva @returns {Confirmacion} */
export function crearConfirmacion(reserva) {
  return Object.freeze({
    id: 'confirmacion-' + reserva.id,
    tipo: 'RESERVA_CONFIRMADA',
    reservaId: reserva.id,
    usuarioId: reserva.usuarioId,
    salaId: reserva.salaId
  });
}
