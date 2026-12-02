// API del panel de clientes interesados de America Sport (Netlify Functions + Netlify Blobs).
//  POST /api/aviso                 (Kapso)  body {clave, nombre, telefono, consulta, ultimos[]}  → guarda
//  GET  /api/avisos?k=PANEL        (página) → lista de los últimos 7 días, más nuevos primero
//  POST /api/atendido?k=PANEL&id=… (página) → alterna atendido / pendiente
// Variables de entorno: AVISOS_CLAVE (la manda Kapso) y PANEL_CLAVE (va en el enlace del personal).
import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";

const DIAS = 7;
const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
const texto = (v, max) => String(v ?? "").replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").trim().slice(0, max);

export default async (req) => {
  try {
    return await manejar(req);
  } catch (e) {
    console.error(e);
    return json({ error: "interno", detalle: String((e && e.message) || e).slice(0, 300) }, 500);
  }
};

async function manejar(req) {
  const url = new URL(req.url);
  const ruta = url.pathname.replace(/\/+$/, "");
  const store = getStore({ name: "avisos", consistency: "strong" });
  const panelOk = process.env.PANEL_CLAVE && url.searchParams.get("k") === process.env.PANEL_CLAVE;

  if (ruta === "/api/aviso" && req.method === "POST") {
    const d = await req.json().catch(() => ({}));
    if (!process.env.AVISOS_CLAVE || d.clave !== process.env.AVISOS_CLAVE) return json({ ok: false, error: "clave" }, 401);
    // Avisos recuperados: se acepta la fecha original (hasta 30 días atrás).
    const f = Number(d.fecha);
    const ahora = f && f <= Date.now() && f > Date.now() - 30 * 86400000 ? f : Date.now();
    const id = `${String(9999999999999 - ahora).padStart(13, "0")}-${randomUUID().slice(0, 8)}`;
    const aviso = {
      id, fecha: ahora, recuperado: !!d.recuperado,
      nombre: texto(d.nombre, 60) || "Cliente",
      telefono: String(d.telefono ?? "").replace(/\D/g, "").slice(0, 15),
      consulta: texto(d.consulta, 400) || "Pidió hablar con un asesor",
      ultimos: (Array.isArray(d.ultimos) ? d.ultimos : []).slice(-3).map((m) => texto(m, 160)).filter(Boolean),
      estado: "pendiente",
    };
    await store.setJSON(id, aviso);
    return json({ ok: true, id });
  }

  if (ruta === "/api/avisos" && req.method === "GET") {
    if (!panelOk) return json({ error: "no autorizado" }, 401);
    const { blobs } = await store.list();
    const limite = Date.now() - DIAS * 86400000;
    const avisos = (await Promise.all(blobs.slice(0, 300).map((b) => store.get(b.key, { type: "json" })))).filter(
      (a) => a && a.fecha >= limite,
    );
    avisos.sort((a, b) => b.fecha - a.fecha);
    return json({ avisos });
  }

  if (ruta === "/api/atendido" && req.method === "POST") {
    if (!panelOk) return json({ error: "no autorizado" }, 401);
    const id = url.searchParams.get("id") || "";
    const a = await store.get(id, { type: "json" });
    if (!a) return json({ error: "no encontrado" }, 404);
    a.estado = a.estado === "atendido" ? "pendiente" : "atendido";
    a.atendido = a.estado === "atendido" ? Date.now() : null;
    await store.setJSON(id, a);
    return json({ ok: true, estado: a.estado });
  }

  return json({ error: "no encontrado" }, 404);
}

export const config = { path: ["/api/aviso", "/api/avisos", "/api/atendido"] };
