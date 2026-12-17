/** @typedef {{id: string, nombre: string, activo: boolean}} Usuario */
/** @param {Usuario[]} usuarios @param {string} codigo */
export function usuarioActivo(usuarios, codigo) {
  return usuarios.some(usuario => usuario.id === codigo && usuario.activo);
}
