// Prueba local de kapso/functions/menu-sin-ia/index.js
import fs from "node:fs";
const code = fs.readFileSync(new URL("../kapso/functions/menu-sin-ia/index.js", import.meta.url), "utf8");
const handler = new Function(`${code}; return handler;`)();
const edges = ["calzado_hombre", "calzado_mujer", "calzado_ninos", "ropa", "accesorios", "ofertas", "calzado", "balones", "catalogo", "cambios", "ubicacion", "envios", "gracias", "saludo_corto", "asesor", "humano", "menu", "sin_respuesta", "cerrar"];
const msg = (m) => ({ available_edges: edges, whatsapp_context: { conversation: { contact_name: "Juan Pérez" }, messages: [{ direction: "outbound", content: "menu" }, { direction: "inbound", ...m }] } });
const casos = [
  [msg({ content: "Selected: Calzado hombre", reply_option_id: "calzado_hombre" }), "calzado_hombre"],
  [msg({ content: "Selected: Ofertas", reply_option_id: "ofertas" }), "ofertas"],
  [msg({ content: "Selected: Hablar con un asesor", reply_option_id: "asesor" }), "asesor"],
  [msg({ content: "Menú" }), "menu"],
  [msg({ content: "hola buenas tardes" }), "saludo_corto"],
  [msg({ content: "tienen las nike air max en 40?" }), "calzado"],
  [msg({ content: "quiero hablar con un asesor" }), "asesor"],
  [msg({ content: "necesito una respuesta sobre mi pedido de ayer" }), "asesor"],
  [msg({ content: "Este en 40 Image attached (image.jpeg) URL: https://x" }), "asesor"],
  [{ available_edges: edges, execution_context: { system: { last_resume: { reason: "timeout" } }, vars: {} } }, "sin_respuesta"],
  [{ available_edges: edges, execution_context: { system: { last_resume: { reason: "timeout" } }, vars: { seguimientos: 1 } } }, "cerrar"],
];
const inicio = (c) => ({ available_edges: ["anuncio", ...edges.filter((e) => !["sin_respuesta", "cerrar"].includes(e))], whatsapp_context: { messages: [{ direction: "inbound", content: c }] } });
casos.push([inicio("¿Cuáles son los modelos de poleras disponibles?"), "anuncio"], [inicio("¿Me pueden mandar más información de las ofertas disponibles?"), "anuncio"], [inicio("Me pueden mandar mas informacion de las ofretas disponibles?"), "ofertas"], [inicio("Hola"), "menu"], [inicio("precio de las chinelas"), "calzado"]);
const palabras = [
  ["Buenas tardes, su ubicación por favor", "ubicacion"], ["Dirección xfavor", "ubicacion"], ["Me puede mandar mapa de ubicación", "ubicacion"],
  ["a qué hora abren el domingo?", "ubicacion"], ["Asen envios a provincias", "envios"], ["envían a Cochabamba?", "envios"],
  ["se puede pagar con QR?", "asesor"], ["puedo cambiar si no me queda?", "cambios"], ["Precio de las chinelas", "calzado"],
  ["Los que están con descuento?", "ofertas"], ["Me puede pasar su catálogo de descuentos", "ofertas"], ["tienen catálogo", "catalogo"],
  ["El precio de los zapatos", "calzado"], ["zapatillas para mujer", "calzado_mujer"], ["chuteras para niño", "calzado_ninos"],
  ["tenis de hombre talla 42", "calzado_hombre"], ["poleras de la selección", "ropa"], ["balones de fútbol", "balones"],
  ["mochilas", "accesorios"], ["su página web?", "catalogo"], ["gracias!", "gracias"], ["Porfavor", "asesor"],
];
for (const [t, e] of palabras) casos.push([msg({ content: t }), e]);
// Cliente que vuelve (ya hay mensajes del bot en el historial)
const vuelve = (c) => ({ available_edges: ["anuncio", ...edges.filter((e) => !["sin_respuesta", "cerrar"].includes(e))],
  whatsapp_context: { messages: [{ direction: "inbound", content: "Hola" }, { direction: "outbound", content: "¡Hola! 👋 Bienvenido a America Sport" }, { direction: "inbound", content: c }] } });
casos.push([vuelve("Hola"), "saludo_corto"], [vuelve("menú"), "menu"], [vuelve("dónde están?"), "ubicacion"],
  [vuelve("ya hice el pedido, cuándo me confirman?"), "asesor"], [vuelve("¿Me pueden mandar más información de las ofertas disponibles?"), "ofertas"],
  [vuelve("gracias"), "gracias"]);
// Recordatorio: uno solo por cliente
casos.push([{ available_edges: edges, execution_context: { system: { last_resume: { reason: "timeout" } }, vars: {} },
  whatsapp_context: { messages: [{ direction: "outbound", content: "¡Hola de nuevo! 👋 ¿Encontraste lo que buscabas? …" }] } }, "cerrar"]);
// Intervención humana (personal escribió desde la app del teléfono)
const ahoraIso = new Date().toISOString(), viejoIso = new Date(Date.now() - 30 * 3600 * 1000).toISOString();
const conHumano = (c, cuando) => ({ available_edges: edges, whatsapp_context: { messages: [
  { direction: "inbound", content: "Hola" }, { direction: "outbound", origin: "cloud_api", content: "Bienvenido" },
  { direction: "outbound", origin: "business_app", content: "Hola, soy Juan de la tienda", created_at: cuando },
  { direction: "inbound", content: c }] } });
casos.push([conHumano("dónde están?", ahoraIso), "humano"], [conHumano("Hola", ahoraIso), "humano"],
  [conHumano("dónde están?", viejoIso), "ubicacion"],
  [{ available_edges: edges, execution_context: { system: { last_resume: { reason: "timeout" } }, vars: {} },
     whatsapp_context: { messages: [{ direction: "outbound", origin: "business_app", content: "te escribo yo", created_at: ahoraIso }] } }, "humano"],
  [{ available_edges: ["anuncio", "menu", "humano", "ubicacion", "asesor"], whatsapp_context: { messages: [
     { direction: "outbound", origin: "business_app", content: "hola", created_at: ahoraIso }, { direction: "inbound", content: "Hola" }] } }, "humano"]);
let fallas = 0;
for (const [body, esperado] of casos) {
  const j = await (await handler(new Request("http://l", { method: "POST", body: JSON.stringify(body) }))).json();
  const ok = j.next_edge === esperado; if (!ok) fallas++;
  console.log(ok ? "OK   " : "FALLA", esperado.padEnd(15), "→", j.next_edge, j.vars && j.vars.aviso_mensaje ? `| aviso: "${j.vars.aviso_mensaje}" de ${j.vars.cliente_nombre}` : "");
}
process.exit(fallas ? 1 : 0);
