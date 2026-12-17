import { salaHabilitada } from '../../domain/salas.js';

/** @param {import('../ports/out/EspaciosRepositoryPort.js').RepositorioEspacios} repositorio
 * @returns {import('../ports/in/EspaciosPort.js').ApiEspacios}
 */
export function crearServicioEspacios(repositorio) {
  return {
    estaHabilitada: codigo => salaHabilitada(repositorio.listar(), codigo),
    listar: () => repositorio.listar()
  };
}
