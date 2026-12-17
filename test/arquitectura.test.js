import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { posix } from 'node:path';
import test from 'node:test';

const raiz = new URL('../', import.meta.url);
const modulos = new Set(['reservas', 'espacios', 'usuarios', 'notificaciones']);

function fuentes(carpeta = 'src') {
  return readdirSync(new URL(carpeta + '/', raiz), { withFileTypes: true }).flatMap(entry => {
    const ruta = carpeta + '/' + entry.name;
    if (entry.isDirectory()) return fuentes(ruta);
    return entry.name.endsWith('.js') ? [ruta] : [];
  });
}

function nivel(ruta) {
  const [, modulo, capa] = ruta.split('/');
  return { modulo: modulos.has(modulo) ? modulo : null, capa };
}

function violacion(origen, spec) {
  const desde = nivel(origen);
  const interno = Boolean(desde.modulo) && ['domain', 'application'].includes(desde.capa);
  if (!spec.startsWith('.')) return interno ? 'El núcleo importa infraestructura externa' : null;
  const destino = posix.normalize(posix.join(posix.dirname(origen), spec));
  const hacia = nivel(destino);
  if (interno && (hacia.modulo !== desde.modulo || !['domain', 'application'].includes(hacia.capa))) {
    return 'El núcleo sale de su módulo o importa un adaptador';
  }
  if (desde.capa === 'domain' && hacia.capa === 'application') return 'El dominio importa aplicación';
  if (hacia.modulo && hacia.modulo !== desde.modulo && destino !== 'src/' + hacia.modulo + '/index.js') {
    return 'Una dependencia externa al módulo evita su API pública';
  }
  return null;
}

test('la regla detecta dependencias prohibidas y acepta la API pública', () => {
  assert.ok(violacion('src/reservas/domain/reserva.js', '../adapters/out/file/FileReservationRepository.js'));
  assert.ok(violacion('src/reservas/application/use-cases/ReservarUseCase.js', 'node:fs'));
  assert.ok(violacion('src/reservas/adapters/out/espacios/EspaciosConsultaAdapter.js', '../../../../espacios/domain/salas.js'));
  assert.equal(violacion('src/bootstrap/componer.js', '../espacios/index.js'), null);
});

test('el código respeta los límites de módulos y del núcleo', () => {
  const hallazgos = [];
  for (const ruta of fuentes()) {
    const texto = readFileSync(new URL(ruta, raiz), 'utf8');
    // Analiza los imports y reexports ESM estáticos del estilo usado en el proyecto.
    const imports = texto.matchAll(/^\s*(?:import|export)\s+(?:[^'";\n]+?\s+from\s+)?['"]([^'"]+)['"]/gm);
    for (const [, spec] of imports) {
      const motivo = violacion(ruta, spec);
      if (motivo) hallazgos.push(ruta + ' → ' + spec + ' (' + motivo + ')');
    }
  }
  assert.deepEqual(hallazgos, []);
});
