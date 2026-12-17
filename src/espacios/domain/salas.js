/** @typedef {{codigo: string, habilitada: boolean}} Sala */
/** @param {Sala[]} salas @param {string} codigo */
export function salaHabilitada(salas, codigo) {
  return salas.some(sala => sala.codigo === codigo && sala.habilitada);
}
