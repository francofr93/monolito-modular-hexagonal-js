export { crearReservar } from './application/use-cases/ReservarUseCase.js';
export { crearReservasEnMemoria } from './adapters/out/memory/InMemoryReservationRepository.js';
export { crearReservasEnArchivo } from './adapters/out/file/FileReservationRepository.js';
export { crearHttpReservas } from './adapters/in/http/reservationRoutes.js';
export { adaptarEspacios } from './adapters/out/espacios/EspaciosConsultaAdapter.js';
