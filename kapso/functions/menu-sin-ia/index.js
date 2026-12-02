// Router del bot SIN IA de America Sport (nodo "decide" en modo función). No usa créditos de IA.
// - Opción del menú tocada (reply_option_id) → esa sección.
// - Palabras clave (ubicación, horario, catálogo, ofertas, envíos, cambios, calzado, ropa, balones…) → esa respuesta.
// - "menú", "opciones" → menú. "hola" → saludo corto (no se repite la bienvenida).
// - Cliente que vuelve a escribir: no se repite la bienvenida ni el anuncio.
// - Recordatorio por falta de respuesta: uno solo por cliente.
// - Si el personal escribió desde la app del teléfono (origin "business_app") en las últimas 24 h → "humano": el bot no responde.
// - Cualquier otra cosa (texto, foto, audio, enlace) → "asesor": avisa al encargado y pasa a humano.
// - Sin respuesta (timeout de la espera) → un seguimiento; si ya hubo uno → "cerrar".
// - Al inicio (edges: anuncio / menu): el mensaje predeterminado del anuncio → "anuncio" (tenis).

const OPCIONES = ["calzado_hombre", "calzado_mujer", "calzado_ninos", "ropa", "accesorios", "ofertas", "ubicacion", "asesor"];

// Palabras clave (texto sin tildes y en minúsculas). El orden importa: la primera que coincide gana.
const PALABRAS_CLAVE = [
  ["asesor", /\b(asesor|asesora|humano|persona|vendedor|vendedora|atencion|hablar con alguien|operador|reclamo|queja)\b/],
  ["envios", /\b(envio|envios|envian|enviar|envias|delivery|domicilio|provincia|provincias|departamento|departamentos|encomienda|cochabamba|la paz|el alto|sucre|tarija|oruro|potosi|beni|pando|trinidad|cobija|montero|warnes)\b/],
  ["cambios", /\b(cambio|cambios|cambiar|devolucion|devoluciones|devolver|garantia)\b/],
  ["ubicacion", /\b(ubicacion|ubicados|ubicadas|ubican|direccion|donde estan|donde queda|donde quedan|donde es|mapa|local|tienda fisica|como llego|horario|horarios|hora|abren|abierto|cierran|atienden|domingo)\b/],
  ["ofertas", /\b(oferta|ofertas|ofretas|descuento|descuentos|black|friday|promo|promocion|promociones|rebaja|rebajas|liquidacion)\b/],
  ["balones", /\b(pelota|pelotas|balon|balones)\b/],
  ["calzado_ninos", /\b(zapatilla|zapatillas|tenis|tennis|calzado|calzados|zapato|zapatos|chutera|chuteras|botin|botines|sandalia|sandalias|crocs|chinela|chinelas)\b.*\b(nino|ninos|nina|ninas|infantil|kids|bebe|escolar)\b|\b(nino|ninos|nina|ninas|infantil|kids|bebe|escolar)\b.*\b(zapatilla|zapatillas|tenis|tennis|calzado|zapato|zapatos|chutera|chuteras|botin|sandalia|sandalias|crocs|chinela|chinelas)\b/],
  ["calzado_mujer", /\b(zapatilla|zapatillas|tenis|tennis|calzado|calzados|zapato|zapatos|sandalia|sandalias|crocs|chinela|chinelas|botin|botines)\b.*\b(mujer|mujeres|dama|damas|chica|femenino)\b|\b(mujer|mujeres|dama|damas|chica|femenino)\b.*\b(zapatilla|zapatillas|tenis|tennis|calzado|zapato|zapatos|sandalia|sandalias|crocs|chinela|chinelas|botin)\b/],
  ["calzado_hombre", /\b(zapatilla|zapatillas|tenis|tennis|calzado|calzados|zapato|zapatos|chutera|chuteras|botin|botines|sandalia|sandalias|chinela|chinelas)\b.*\b(hombre|hombres|varon|caballero|masculino)\b|\b(hombre|hombres|varon|caballero|masculino)\b.*\b(zapatilla|zapatillas|tenis|tennis|calzado|zapato|zapatos|chutera|chuteras|botin|sandalia|chinela)\b/],
  ["calzado", /\b(zapatilla|zapatillas|tenis|tennis|calzado|calzados|zapato|zapatos|chutera|chuteras|botin|botines|sandalia|sandalias|crocs|chinela|chinelas|nike|adidas|puma|reebok|asics|vans|fila|new balance|under armour|umbro|penalty|olympikus)\b/],
  ["ropa", /\b(ropa|polera|poleras|camiseta|camisetas|short|shorts|buzo|buzos|calza|calzas|chamarra|chamarras|conjunto|conjuntos|pantalon|pantalones|bermuda|bermudas|blusa|blusas|medias|polo|polos)\b/],
  ["accesorios", /\b(accesorio|accesorios|mochila|mochilas|gorra|gorras|gorro|guante|guantes|canillera|canilleras|rodillera|rodilleras|bolso|bolsos|botella|botellas|mancuerna|mancuernas|pesas|raqueta|raquetas|lentes|reloj|relojes)\b/],
  ["catalogo", /\b(catalogo|catalogos|pagina|web|link|enlace|sitio|modelos|productos|precio|precios|cuanto|cuesta|costo|tallas|talla|stock|disponible|disponibles|que tienen|que hay)\b/],
  ["gracias", /^(gracias|muchas gracias|ok|okay|okey|vale|listo|perfecto|genial|excelente|buenisimo|dale|bueno|👍|🙏|❤️)[\s!.]*$/],
];

function normalizar(texto) {
  return String(texto || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
}

function palabraClave(texto, edges) {
  const t = normalizar(texto);
  for (const [edge, re] of PALABRAS_CLAVE) if (edges.includes(edge) && re.test(t)) return edge;
  return null;
}
// Texto predeterminado del anuncio de Meta (el video muestra poleras, balones y tenis): se responde con ofertas y esas categorías.
// Incluye el texto viejo ("modelos de poleras disponibles") y el nuevo ("más información de las ofertas disponibles").
const MENSAJE_ANUNCIO = /modelos de poleras disponibles|informaci[oó]n de las ofertas|ofertas disponibles/i;
const PIDE_MENU = /^(men[uú]|inicio|opciones|volver|ver opciones)(?=$|[\s!.,?¡¿])/iu;
const SALUDO = /^(hola+|holi|ola|buenas|buen[oa]s (d[ií]as|tardes|noches)|que tal|qué tal|hey)(?=$|[\s!.,?¡¿])/iu;
const TEXTO_RECORDATORIO = "¿Encontraste lo que buscabas?";

function limpiar(texto) {
  // Meta no acepta saltos de línea, tabs ni más de 4 espacios seguidos en los parámetros de plantilla.
  return String(texto || "")
    .replace(/Image attached[^]*$/i, "[envió una foto]")
    .replace(/(Audio|Video|Document|Sticker) attached[^]*$/i, "[envió un archivo]")
    .replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").trim().slice(0, 300) || "[mensaje sin texto]";
}

function ultimoMensajeDelCliente(body) {
  const msgs = (body.whatsapp_context && body.whatsapp_context.messages) || [];
  for (let i = msgs.length - 1; i >= 0; i--) if (msgs[i].direction === "inbound") return msgs[i];
  return null;
}

// ---- Intervención humana ----
// Mensajes que el personal manda desde la app WhatsApp Business del teléfono de la tienda (coexistencia)
// llegan con origin "business_app" (el bot y la API usan "cloud_api"). Si una persona escribió al cliente
// en las últimas HORAS_SILENCIO horas, el bot no responde y deja la conversación al personal.
const HORAS_SILENCIO = 24;
const ORIGENES_HUMANOS = ["business_app", "inbox", "app", "smb_app"];

function fechaMs(m) {
  const t = m.created_at || m.timestamp || m.updated_at;
  if (!t) return 0;
  const n = Number(t);
  if (Number.isFinite(n) && n > 0) return n < 1e12 ? n * 1000 : n;
  const d = Date.parse(t);
  return Number.isFinite(d) ? d : 0;
}

function intervinoUnHumano(body) {
  const msgs = (body.whatsapp_context && body.whatsapp_context.messages) || [];
  const limite = Date.now() - HORAS_SILENCIO * 3600 * 1000;
  return msgs.some((m) => m.direction === "outbound" && ORIGENES_HUMANOS.includes(String(m.origin || "").toLowerCase()) &&
    (fechaMs(m) === 0 || fechaMs(m) >= limite));
}

function mensajesDelBot(body) {
  const msgs = (body.whatsapp_context && body.whatsapp_context.messages) || [];
  return msgs.filter((m) => m.direction === "outbound");
}

// ¿El cliente ya habló antes con la tienda o el bot? (hay mensajes enviados en el historial)
function esClienteQueVuelve(body) {
  return mensajesDelBot(body).length > 0;
}

function yaRecibioRecordatorio(body) {
  return mensajesDelBot(body).some((m) => String(m.content || "").includes(TEXTO_RECORDATORIO));
}

function motivoReanudacion(body) {
  const sys = (body.execution_context && body.execution_context.system) || {};
  return (sys.last_resume && sys.last_resume.reason) || sys.last_resume_reason || null;
}

function nombreDelCliente(body) {
  const conv = (body.whatsapp_context && body.whatsapp_context.conversation) || {};
  const n = conv.contact_name || (conv.contact && conv.contact.name) || "";
  return limpiar(n).slice(0, 60) === "[mensaje sin texto]" || !n ? "Cliente" : limpiar(n).slice(0, 60);
}

function responder(next_edge, vars) {
  return new Response(JSON.stringify(vars ? { next_edge, vars } : { next_edge }), {
    headers: { "Content-Type": "application/json" },
  });
}

async function handler(request, env) {
  const body = await request.json().catch(() => ({}));
  const edges = body.available_edges || [];
  const vars = (body.execution_context && body.execution_context.vars) || {};

  // Una persona de la tienda ya está atendiendo este chat → el bot se calla.
  if (intervinoUnHumano(body)) {
    if (edges.includes("humano")) return responder("humano", { intervencion_humana: true });
    if (edges.includes("cerrar")) return responder("cerrar", { intervencion_humana: true });
  }


  // Primer mensaje de la conversación: ¿viene del anuncio?
  if (edges.includes("anuncio")) {
    const m = ultimoMensajeDelCliente(body);
    const t = (m && m.content) || vars.last_user_input || "";
    const vuelve = esClienteQueVuelve(body);
    if (MENSAJE_ANUNCIO.test(t) && !vuelve) return responder("anuncio");
    const clave = palabraClave(t, edges);
    if (clave === "asesor" || clave === "envios")
      return responder(clave, { seguimientos: 0, aviso_mensaje: limpiar(t), cliente_nombre: nombreDelCliente(body) });
    if (clave && clave !== "gracias") return responder(clave, { seguimientos: 0 });
    if (!vuelve) return responder("menu", { seguimientos: 0 });
    // Cliente que vuelve: no repetir el saludo de bienvenida.
    if (PIDE_MENU.test(t.trim())) return responder("menu", { seguimientos: 0 });
    if (SALUDO.test(t.trim()) || clave === "gracias") return responder(clave === "gracias" ? "gracias" : "saludo_corto", { seguimientos: 0 });
    return responder("asesor", { seguimientos: 0, aviso_mensaje: limpiar(t), cliente_nombre: nombreDelCliente(body) });
  }

  if (motivoReanudacion(body) === "timeout") {
    const n = Number(vars.seguimientos || 0);
    if (n >= 1 || yaRecibioRecordatorio(body)) return responder("cerrar");
    return responder("sin_respuesta", { seguimientos: n + 1 });
  }

  const msg = ultimoMensajeDelCliente(body);
  const opcion = msg && msg.reply_option_id;
  if (opcion && OPCIONES.includes(opcion) && edges.includes(opcion)) {
    return responder(opcion, { seguimientos: 0, ...(opcion === "asesor" ? { aviso_mensaje: "Pidió hablar con un asesor", cliente_nombre: nombreDelCliente(body) } : {}) });
  }

  const texto = (msg && msg.content) || vars.last_user_input || "";
  const clave = palabraClave(texto, edges);
  if (clave === "asesor" || clave === "envios")
    return responder(clave, { seguimientos: 0, aviso_mensaje: limpiar(texto), cliente_nombre: nombreDelCliente(body) });
  if (clave) return responder(clave, { seguimientos: 0 });
  if (PIDE_MENU.test(String(texto).trim())) return responder("menu", { seguimientos: 0 });
  if (SALUDO.test(String(texto).trim())) return responder("saludo_corto", { seguimientos: 0 });

  return responder("asesor", { seguimientos: 0, aviso_mensaje: limpiar(texto), cliente_nombre: nombreDelCliente(body) });
}
