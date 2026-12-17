# Reservas de aulas del campus

Monolito modular hexagonal en JavaScript. Requiere Node.js 22 o superior y npm. Express implementa el adaptador HTTP de entrada.

## Módulos

| Módulo | Responsabilidad | API pública |
|---|---|---|
| Reservas | Valida intervalos, evita solapamientos y guarda reservas. | `src/reservas/index.js` |
| Espacios | Mantiene el catálogo de aulas y su habilitación. | `src/espacios/index.js` |
| Usuarios | Consulta usuarios ficticios y su estado. | `src/usuarios/index.js` |
| Notificaciones | Registra confirmaciones en memoria. | `src/notificaciones/index.js` |

`src/bootstrap/componer.js` conecta las implementaciones. `src/application/use-cases/flujo-reserva.js` coordina el registro de la confirmación después de guardar la reserva.

## Ejecutar

```powershell
npm install
npm run demo
npm test
npm run dev
```

En otra terminal PowerShell, envía una reserva.

```powershell
$solicitud = @{
  usuarioId = 'U-001'
  salaId = 'A-101'
  desde = '2027-03-10T09:00:00Z'
  hasta = '2027-03-10T10:00:00Z'
} | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:3000/reservas' -ContentType 'application/json' -Body $solicitud
Invoke-RestMethod -Uri 'http://127.0.0.1:3000/notificaciones'
```

Repite el POST para observar el conflicto `409`. Consulta los catálogos con `GET /salas` y `GET /usuarios`. El usuario `U-002` está inactivo y la sala `B-202` está deshabilitada. Una solicitud para ellos devuelve `403` y `404`, respectivamente.

## Almacenamiento

`npm run dev` recarga el servidor al guardar cambios. Para conservar reservas al reiniciar, detén el servidor con Ctrl+C y ejecuta `npm run dev -- archivo 3000 data/reservas.json`. Las confirmaciones permanecen en memoria y se pierden al reiniciar. Si falla su registro después de guardar, la respuesta incluye `confirmacion: "no_registrada"`. El ejemplo carece de reintentos automáticos.

La escritura del archivo está pensada para un solo proceso. Una solución con varias instancias necesitaría una persistencia que garantice la exclusión de reservas simultáneas. Los usuarios y las salas son datos ficticios. La consulta de estado de usuario sirve para el ejercicio y carece de autenticación.

Consulta las [vistas C4 de este proyecto](docs/c4/README.md), con fuentes Graphviz y exportaciones SVG y PNG.
