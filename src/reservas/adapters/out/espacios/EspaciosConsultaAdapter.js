/** @returns {import('../../../application/ports/out/ConsultaSalasPort.js').ConsultaSalas} */
export function adaptarEspacios(apiEspacios) {
  return {
    async estaHabilitada(salaId) {
      return apiEspacios.estaHabilitada(salaId);
    }
  };
}
