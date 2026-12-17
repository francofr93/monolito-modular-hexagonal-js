import { crearServicioNotificaciones } from './application/use-cases/ServicioNotificacionesUseCase.js';
import { crearNotificacionesEnMemoria } from './adapters/out/memory/InMemoryRepository.js';

export function crearApiNotificaciones() {
  return crearServicioNotificaciones(crearNotificacionesEnMemoria());
}
