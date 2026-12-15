// Router del flujo America Sport (nodos "decide" en modo función).
// - Después del agente (edges: pedido / esperar / consulta / asesor): usa la variable `siguiente` que guarda el agente.
// - Después de una espera (edges: respondio / sin_respuesta): usa system.last_resume.reason.
// - Si el flujo tiene el camino "humano" y el personal escribió desde la app del teléfono en 24 h → "humano".
// - Al inicio (edges: humano / sigue): "sigue" si nadie del personal intervino.

// Intervención humana: mensajes del personal desde la app WhatsApp Business (origin "business_app")
// en las últimas 24 h → el bot no responde.
const HORAS_SILENCIO = 24;
function fechaMs(m) {
  const t = m.created_at || m.timestamp || m.updated_at; if (!t) return 0;
  const n = Number(t); if (Number.isFinite(n) && n > 0) return n < 1e12 ? n * 1000 : n;
  const d = Date.parse(t); return Number.isFinite(d) ? d : 0;
}
// Dueño y números de prueba: el bot siempre les responde aunque el personal les haya escrito desde el teléfono.
const SIEMPRE_RESPONDER = ["59172181658", "59177213515"];
function telefonoDe(body) {
  const ec = body.execution_context || {};
  const conv = (body.whatsapp_context && body.whatsapp_context.conversation) || {};
  return String((ec.context && ec.context.phone_number) || conv.phone_number || "").replace(/\D/g, "");
}

function intervinoUnHumano(body) {
  if (SIEMPRE_RESPONDER.includes(telefonoDe(body))) return false;
  const msgs = (body.whatsapp_context && body.whatsapp_context.messages) || [];
  const limite = Date.now() - HORAS_SILENCIO * 3600 * 1000;
  return msgs.some((m) => m.direction === "outbound" && ["business_app", "inbox", "app", "smb_app"].includes(String(m.origin || "").toLowerCase()) &&
    (fechaMs(m) === 0 || fechaMs(m) >= limite));
}

function motivoReanudacion(body) {
  const ec = body.execution_context || {};
  const candidatos = [
    ec.system && ec.system.last_resume && ec.system.last_resume.reason,
    ec.system && ec.system.last_resume_reason,
    body.system && body.system.last_resume && body.system.last_resume.reason,
    ec.vars && ec.vars.system && ec.vars.system.last_resume && ec.vars.system.last_resume.reason,
  ];
  return candidatos.find((v) => typeof v === "string") || null;
}

async function handler(request, env) {
  const body = await request.json().catch(() => ({}));
  const edges = body.available_edges || [];
  const vars = (body.execution_context && body.execution_context.vars) || {};
  let next_edge;

  if (edges.includes("humano") && intervinoUnHumano(body)) return new Response(JSON.stringify({ next_edge: "humano" }), { headers: { "Content-Type": "application/json" } });
  if (edges.includes("sigue")) return new Response(JSON.stringify({ next_edge: "sigue" }), { headers: { "Content-Type": "application/json" } });

  if (edges.includes("pedido")) {
    const sig = String(vars.siguiente || "").toLowerCase();
    // "consulta" = el cliente pidió un modelo que no existe → avisar al personal (si el flujo tiene ese camino).
    next_edge = sig === "pedido" ? "pedido"
      : sig === "asesor" && edges.includes("asesor") ? "asesor"
      : sig === "consulta" && edges.includes("consulta") ? "consulta"
      : "esperar";
    return new Response(JSON.stringify({ next_edge, vars: { siguiente: "" } }), {
      headers: { "Content-Type": "application/json" },
    });
  }

  if (edges.includes("sin_respuesta")) {
    const motivo = motivoReanudacion(body);
    next_edge = motivo === "timeout" ? "sin_respuesta" : "respondio";
    console.log(JSON.stringify({ motivo, system: (body.execution_context || {}).system }));
    return new Response(JSON.stringify({ next_edge }), { headers: { "Content-Type": "application/json" } });
  }

  return new Response(JSON.stringify({ next_edge: edges[0] }), { headers: { "Content-Type": "application/json" } });
}
