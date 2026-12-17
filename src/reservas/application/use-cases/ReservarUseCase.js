import { crearReserva } from '../../domain/reserva.js';
import { ReservationApplicationError } from '../errors/ReservationApplicationError.js';

/**
 * @param {{reservas: import('../ports/out/ReservationRepositoryPort.js').Reservas, consultarSalas: import('../ports/out/ConsultaSalasPort.js').ConsultaSalas, consultarUsuarios: import('../ports/out/ConsultaUsuariosPort.js').ConsultaUsuarios, generarId: () => string}} dependencias
 * @returns {import('../ports/in/ReservarPort.js').Reservar}
 */
export function crearReservar({ reservas, consultarSalas, consultarUsuarios, generarId }) {
  return async solicitud => {
    const reserva = crearReserva({ ...solicitud, id: generarId() });
    if (!await consultarUsuarios.estaActivo(reserva.usuarioId)) {
      throw new ReservationApplicationError('USUARIO_NO_ACTIVO', 'El usuario no existe o está inactivo.');
    }
    if (!await consultarSalas.estaHabilitada(reserva.salaId)) {
      throw new ReservationApplicationError('SALA_NO_DISPONIBLE', 'La sala no está habilitada o no existe.');
    }
    if (!await reservas.insertarSiLibre(reserva)) {
      throw new ReservationApplicationError('SOLAPAMIENTO', 'La sala ya está reservada para ese horario.');
    }
    return reserva;
  };
}
