import { ErrorReserva } from '../../domain/reserva.js';

export class ReservationApplicationError extends ErrorReserva {
  constructor(codigo, mensaje) {
    super(codigo, mensaje);
    this.name = 'ReservationApplicationError';
  }
}
