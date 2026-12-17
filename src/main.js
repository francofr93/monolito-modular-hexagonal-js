import { componer } from './bootstrap/componer.js';

const [modo = 'memoria', puerto = '3000', ruta] = process.argv.slice(2);
const servidor = componer({ modo, ruta }).listen(Number(puerto), '127.0.0.1', () => {
  console.log('Reservas de campus en http://127.0.0.1:' + servidor.address().port + ' (' + modo + ')');
});
