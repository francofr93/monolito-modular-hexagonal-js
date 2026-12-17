/** @returns {import('../../../application/ports/out/NotificacionesRepositoryPort.js').RepositorioNotificaciones} */
export function crearNotificacionesEnMemoria() {
  const registros = [];
  return {
    async guardar(confirmacion) { registros.push(confirmacion); },
    listar: () => [...registros]
  };
}
