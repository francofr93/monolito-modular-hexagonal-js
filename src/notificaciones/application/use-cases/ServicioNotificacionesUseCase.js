import { crearConfirmacion } from '../../domain/confirmacion.js';

/** @param {import('../ports/out/NotificacionesRepositoryPort.js').RepositorioNotificaciones} repositorio
 * @returns {import('../ports/in/NotificacionesPort.js').ApiNotificaciones}
 */
export function crearServicioNotificaciones(repositorio) {
  return {
    async registrarConfirmacion(reserva) {
      const confirmacion = crearConfirmacion(reserva);
      await repositorio.guardar(confirmacion);
      return confirmacion;
    },
    listar: () => repositorio.listar()
  };
}
