/**
 * Panel de avisos de America Sport (Google Apps Script, gratis).
 * Reemplaza el aviso por WhatsApp al encargado: el bot de Kapso manda cada "cliente interesado"
 * aquí y el personal lo ve en una página web desde cualquier celular, con botón para escribirle.
 *
 * INSTALACIÓN (una sola vez) — ver google/panel-avisos/INSTALAR.md
 *  1. Crear una hoja de Google → Extensiones → Apps Script → pegar este archivo y Pagina.html.
 *  2. Cambiar CLAVE por una clave larga (la misma que se pone en Kapso).
 *  3. Implementar → Nueva implementación → Aplicación web → Ejecutar como: Yo → Acceso: Cualquier persona.
 *  4. Copiar la URL /exec. Panel para el personal: URL/exec?k=CLAVE
 */

const CLAVE = 'CAMBIAR_POR_UNA_CLAVE_LARGA';   // misma clave que en Kapso
const HOJA = 'Avisos';
const COLUMNAS = ['id', 'fecha', 'nombre', 'telefono', 'consulta', 'ultimos', 'estado', 'atendido'];
const DIAS_VISIBLES = 7;

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let h = ss.getSheetByName(HOJA);
  if (!h) {
    h = ss.insertSheet(HOJA);
    h.appendRow(COLUMNAS);
    h.setFrozenRows(1);
  }
  return h;
}

function texto_(v, max) {
  return String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ').trim().slice(0, max);
}

/** Kapso → guarda un aviso. Cuerpo JSON: {clave, nombre, telefono, consulta, ultimos[]} */
function doPost(e) {
  let d = {};
  try { d = JSON.parse(e.postData.contents || '{}'); } catch (err) {}
  if (d.clave !== CLAVE) return json_({ ok: false, error: 'clave' });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const id = Utilities.getUuid().slice(0, 8);
    hoja_().appendRow([
      id,
      new Date(),
      texto_(d.nombre, 60) || 'Cliente',
      "'" + String(d.telefono || '').replace(/\D/g, ''),   // ' para que Sheets no lo trate como número
      texto_(d.consulta, 400) || 'Pidió hablar con un asesor',
      (d.ultimos || []).map(function (m) { return texto_(m, 160); }).join(' | '),
      'pendiente',
      '',
    ]);
    return json_({ ok: true, id: id });
  } finally {
    lock.releaseLock();
  }
}

/** Página del personal: URL/exec?k=CLAVE */
function doGet(e) {
  if (!e || !e.parameter || e.parameter.k !== CLAVE) {
    return HtmlService.createHtmlOutput('<p style="font:16px sans-serif;padding:24px">No autorizado.</p>');
  }
  const t = HtmlService.createTemplateFromFile('Pagina');
  t.clave = CLAVE;
  return t.evaluate()
    .setTitle('Avisos · America Sport')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Llamado desde la página: lista de avisos de los últimos días, más nuevos primero */
function obtenerAvisos(clave) {
  if (clave !== CLAVE) throw new Error('No autorizado');
  const valores = hoja_().getDataRange().getValues();
  const limite = Date.now() - DIAS_VISIBLES * 86400000;
  const avisos = [];
  for (let i = 1; i < valores.length; i++) {
    const r = valores[i];
    const fecha = r[1] instanceof Date ? r[1].getTime() : 0;
    if (!r[0] || fecha < limite) continue;
    avisos.push({
      id: String(r[0]), fecha: fecha, nombre: String(r[2]), telefono: String(r[3]).replace(/\D/g, ''),
      consulta: String(r[4]), ultimos: String(r[5]), estado: String(r[6] || 'pendiente'),
    });
  }
  return avisos.sort(function (a, b) { return b.fecha - a.fecha; });
}

/** Llamado desde la página: alterna atendido / pendiente */
function cambiarEstado(clave, id) {
  if (clave !== CLAVE) throw new Error('No autorizado');
  const h = hoja_();
  const ids = h.getRange(2, 1, Math.max(h.getLastRow() - 1, 1), 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === String(id)) {
      const celda = h.getRange(i + 2, 7);
      const nuevo = celda.getValue() === 'atendido' ? 'pendiente' : 'atendido';
      celda.setValue(nuevo);
      h.getRange(i + 2, 8).setValue(nuevo === 'atendido' ? new Date() : '');
      return nuevo;
    }
  }
  throw new Error('Aviso no encontrado');
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
