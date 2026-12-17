/** @returns {import('../../../application/ports/out/UsuariosRepositoryPort.js').RepositorioUsuarios} */
export function crearUsuariosEnMemoria() {
  const usuarios = [
    { id: 'U-001', nombre: 'Ana Pérez', activo: true },
    { id: 'U-002', nombre: 'Luis Mora', activo: false }
  ];
  return { listar: () => usuarios.map(usuario => ({ ...usuario })) };
}
