import { usuarioActivo } from '../../domain/usuarios.js';

/** @param {import('../ports/out/UsuariosRepositoryPort.js').RepositorioUsuarios} repositorio
 * @returns {import('../ports/in/UsuariosPort.js').ApiUsuarios}
 */
export function crearServicioUsuarios(repositorio) {
  return {
    async estaActivo(codigo) { return usuarioActivo(repositorio.listar(), codigo); },
    listar: () => repositorio.listar()
  };
}
