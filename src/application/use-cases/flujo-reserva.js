// Coordina dos módulos mediante sus API públicas después de guardar la reserva.
export function crearFlujoReserva({ reservar, registrarConfirmacion }) {
  return async solicitud => {
    const reserva = await reservar(solicitud);
    try {
      await registrarConfirmacion(reserva);
      return { ...reserva, confirmacion: 'registrada' };
    } catch {
      // La reserva ya existe. Informamos el fallo sin duplicar la operación.
      return { ...reserva, confirmacion: 'no_registrada' };
    }
  };
}
