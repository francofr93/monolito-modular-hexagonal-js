/** @returns {import('../../../application/ports/out/EspaciosRepositoryPort.js').RepositorioEspacios} */
export function crearEspaciosEnMemoria() {
  const catalogo = [
    { codigo: 'A-101', habilitada: true },
    { codigo: 'B-202', habilitada: false }
  ];
  return { listar: () => catalogo.map(sala => ({ ...sala })) };
}
