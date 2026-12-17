import { crearServicioUsuarios } from './application/use-cases/ServicioUsuariosUseCase.js';
import { crearUsuariosEnMemoria } from './adapters/out/memory/InMemoryRepository.js';

// API pública del módulo Usuarios.
export function crearApiUsuarios() {
  return crearServicioUsuarios(crearUsuariosEnMemoria());
}
