/**
 * Contrato del puerto de entrada Reservar.
 * @typedef {{usuarioId: string, salaId: string, desde: string, hasta: string}} SolicitudReserva
 * @typedef {(solicitud: SolicitudReserva) => Promise<import('../../../domain/reserva.js').Reserva>} Reservar
 */
export {};
