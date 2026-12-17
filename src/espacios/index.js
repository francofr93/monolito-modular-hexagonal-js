import { crearServicioEspacios } from './application/use-cases/ServicioEspaciosUseCase.js';
import { crearEspaciosEnMemoria } from './adapters/out/memory/InMemoryRepository.js';

// API pública del módulo. Los consumidores no reciben el catálogo interno.
export function crearApiEspacios() {
  return crearServicioEspacios(crearEspaciosEnMemoria());
}
