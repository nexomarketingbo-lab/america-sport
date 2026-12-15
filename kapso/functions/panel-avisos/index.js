// Panel de avisos de America Sport (Kapso Function, Cloudflare Worker). Reemplaza los avisos por
// plantilla de WhatsApp (que cuestan por mensaje) por una página web gratuita para el personal.
//
// 1) POST desde el workflow (nodo "function"): guarda el aviso del cliente en KV.
// 2) GET  ?t=TOKEN               → página web del panel (para abrir en uno o varios celulares).
// 3) GET  ?t=TOKEN&formato=json  → lista de avisos en JSON (la página la consulta cada 15 s).
// 4) POST ?t=TOKEN&accion=atendido&id=…  → marca un aviso como atendido.
// 5) POST {panel:true, t, accion:"listar"|"atendido", id} → lo usa la página del panel alojada aparte
//    (la URL /invoke de Kapso solo acepta POST, así que la página no puede servirse desde aquí).
//
// Secretos de la función: PANEL_TOKEN (clave larga que va en el enlace del panel),
// AVISOS_URL (URL /exec del panel de Google Apps Script) y AVISOS_CLAVE (la CLAVE de Code.gs).
// Solo se aceptan avisos de los workflows de WORKFLOWS_PERMITIDOS.

const WORKFLOWS_PERMITIDOS = [
  "e8f6cb1b-bd52-4b0e-b2c2-7ddb5557d090", // America Sport - Menú sin IA
  "4ecd9803-8286-4948-ac8e-743aaaabf8b9", // America Sport - Asistente WhatsApp (IA)
];
const DIAS_GUARDADO = 7;
const MAX_AVISOS = 100;
const ZONA = "America/La_Paz"; // Bolivia (UTC-4)

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...CORS },
  });
}

function limpiar(t, max) {
  return String(t || "").replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " ").trim().slice(0, max);
}

function soloDigitos(t) {
  return String(t || "").replace(/\D/g, "");
}

// ---------- 1) Guardar aviso (llamado desde el workflow) ----------
async function guardarAviso(body, env) {
  const flowId = body.flow_info && body.flow_info.id;
  if (!WORKFLOWS_PERMITIDOS.includes(flowId)) return json({ error: "workflow no permitido" }, 403);

  const ec = body.execution_context || {};
  const vars = ec.vars || {};
  const ctx = ec.context || {};
  const conv = (body.whatsapp_context && body.whatsapp_context.conversation) || {};
  const telefono = soloDigitos(ctx.phone_number || conv.phone_number);
  const nombre = limpiar(vars.cliente_nombre || conv.contact_name || "", 60) || "Cliente";
  const consulta = limpiar(vars.aviso_mensaje || vars.consulta_busqueda || vars.pedido_modelo || "", 400) || "Pidió hablar con un asesor";
  const detalle = limpiar([vars.pedido_detalle, vars.pedido_enlace].filter(Boolean).join(" · "), 300);

  // Últimos mensajes del cliente como resumen (máx. 3)
  const msgs = ((body.whatsapp_context && body.whatsapp_context.messages) || [])
    .filter((m) => m.direction === "inbound")
    .slice(-3)
    .map((m) => limpiar(String(m.content || "").replace(/(Image|Audio|Video|Document|Sticker) attached[^]*$/i, "[$1]"), 160))
    .filter(Boolean);

  const ahora = Date.now();
  const id = `${String(9999999999999 - ahora).padStart(13, "0")}-${crypto.randomUUID().slice(0, 8)}`;
  const aviso = { id, creado: ahora, telefono, nombre, consulta, detalle, ultimos: msgs, estado: "pendiente" };
  await env.KV.put(`aviso:${id}`, JSON.stringify(aviso), {
    expirationTtl: DIAS_GUARDADO * 86400,
    metadata: { estado: "pendiente" },
  });

  // Reenviar al panel de Google (Apps Script) si está configurado. Nunca hace fallar el flujo.
  let enviado_google = false;
  if (env.AVISOS_URL && env.AVISOS_CLAVE) {
    try {
      const r = await fetch(env.AVISOS_URL, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clave: env.AVISOS_CLAVE, nombre, telefono, consulta, ultimos: msgs }),
      });
      const t = await r.text();
      enviado_google = r.ok && t.includes('"ok":true');
    } catch (_) {}
  }
  return json({ vars: { aviso_guardado: true, aviso_id: id, aviso_google: enviado_google } });
}

// ---------- 2/3) Leer avisos ----------
async function listarAvisos(env) {
  const lista = await env.KV.list({ prefix: "aviso:", limit: MAX_AVISOS });
  const avisos = await Promise.all(lista.keys.map((k) => env.KV.get(k.name, { type: "json" })));
  return avisos.filter(Boolean).sort((a, b) => b.creado - a.creado);
}

async function marcarAtendido(env, id) {
  const clave = `aviso:${id}`;
  const aviso = await env.KV.get(clave, { type: "json" });
  if (!aviso) return json({ error: "no encontrado" }, 404);
  aviso.estado = aviso.estado === "atendido" ? "pendiente" : "atendido";
  aviso.atendido = aviso.estado === "atendido" ? Date.now() : null;
  const restante = Math.max(3600, Math.round((aviso.creado + DIAS_GUARDADO * 86400000 - Date.now()) / 1000));
  await env.KV.put(clave, JSON.stringify(aviso), { expirationTtl: restante, metadata: { estado: aviso.estado } });
  return json({ ok: true, estado: aviso.estado });
}

// ---------- Página ----------
function pagina(token) {
  return `<!doctype html>
<html lang="es"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Avisos · America Sport</title>
<style>
:root{--bg:#f4f6fb;--card:#fff;--txt:#14213d;--muted:#6b7280;--accent:#1f6feb;--ok:#16a34a;--warn:#f59e0b;--line:#e5e7eb}
@media (prefers-color-scheme:dark){:root{--bg:#0f172a;--card:#111c33;--txt:#e5e7eb;--muted:#94a3b8;--accent:#4c8dff;--line:#1f2a44}}
*{box-sizing:border-box}body{margin:0;font:16px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:var(--bg);color:var(--txt)}
header{position:sticky;top:0;background:var(--accent);color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px;z-index:2}
header h1{font-size:18px;margin:0;flex:1}.badge{background:#fff;color:var(--accent);border-radius:999px;padding:2px 10px;font-weight:700}
main{max-width:720px;margin:0 auto;padding:12px 16px 40px}
.barra{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 12px}
button,.btn{border:0;border-radius:10px;padding:10px 14px;font-size:15px;font-weight:600;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}
.sec{background:var(--card);color:var(--txt);border:1px solid var(--line)}
.wa{background:#25d366;color:#05301a}.hecho{background:var(--card);color:var(--muted);border:1px solid var(--line)}
.card{background:var(--card);border:1px solid var(--line);border-left:5px solid var(--warn);border-radius:12px;padding:12px 14px;margin:10px 0}
.card.atendido{border-left-color:var(--ok);opacity:.65}
.top{display:flex;justify-content:space-between;gap:8px;align-items:baseline}.nombre{font-weight:700;font-size:17px}
.hora{color:var(--muted);font-size:13px;white-space:nowrap}.tel{color:var(--muted);font-size:14px;margin:2px 0 6px}
.consulta{margin:6px 0}.ult{color:var(--muted);font-size:14px;margin:4px 0 8px;padding-left:10px;border-left:2px solid var(--line)}
.acciones{display:flex;gap:8px;flex-wrap:wrap}.vacio{text-align:center;color:var(--muted);padding:40px 0}
.nota{color:var(--muted);font-size:13px;margin-top:18px}
</style></head><body>
<header><h1>Avisos · America Sport</h1><span class="badge" id="pend">…</span></header>
<main>
<div class="barra">
  <button class="sec" id="sonido">🔔 Activar sonido y notificaciones</button>
  <button class="sec" id="filtro">Ver: pendientes</button>
</div>
<div id="lista"><p class="vacio">Cargando…</p></div>
<p class="nota">Se actualiza solo cada 15 segundos. "Escribir por WhatsApp" abre el WhatsApp de <b>este</b> teléfono: para responder como la tienda, abre esta página en el teléfono de la tienda. Los avisos se borran solos a los 7 días.</p>
</main>
<script>
const T=${JSON.stringify(token)};const base=location.pathname+"?t="+encodeURIComponent(T);
let soloPend=true,conocidos=null,sonidoOn=false,ctx=null;
const fmt=new Intl.DateTimeFormat("es-BO",{timeZone:"${ZONA}",weekday:"short",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function beep(){if(!sonidoOn)return;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();[0,.25].forEach(t=>{const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=880;o.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.25,ctx.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+t+.2);o.start(ctx.currentTime+t);o.stop(ctx.currentTime+t+.2)})}catch(e){}if(navigator.vibrate)navigator.vibrate([200,100,200])}
function notificar(a){try{if("Notification"in window&&Notification.permission==="granted")new Notification("Nuevo aviso · America Sport",{body:a.nombre+": "+a.consulta,tag:a.id})}catch(e){}}
function waLink(a){const txt="Hola "+(a.nombre&&a.nombre!=="Cliente"?a.nombre+", ":"")+"te escribe America Sport 🙌 Vimos tu consulta: "+a.consulta;return "https://wa.me/"+a.telefono+"?text="+encodeURIComponent(txt)}
function pintar(avisos){const pend=avisos.filter(a=>a.estado!=="atendido");document.getElementById("pend").textContent=pend.length+" pendiente"+(pend.length===1?"":"s");document.title=(pend.length?"("+pend.length+") ":"")+"Avisos · America Sport";
const ver=soloPend?pend:avisos;const el=document.getElementById("lista");
if(!ver.length){el.innerHTML='<p class="vacio">'+(soloPend?"No hay avisos pendientes 🎉":"No hay avisos")+'</p>';return}
el.innerHTML=ver.map(a=>'<div class="card '+(a.estado==="atendido"?"atendido":"")+'"><div class="top"><span class="nombre">'+esc(a.nombre)+'</span><span class="hora">'+esc(fmt.format(new Date(a.creado)))+'</span></div>'+
'<div class="tel">+'+esc(a.telefono)+'</div><div class="consulta"><b>Consulta:</b> '+esc(a.consulta)+'</div>'+(a.detalle?'<div class="consulta">'+esc(a.detalle)+'</div>':'')+
(a.ultimos&&a.ultimos.length?'<div class="ult">'+a.ultimos.map(esc).join("<br>")+'</div>':'')+
'<div class="acciones"><a class="btn wa" target="_blank" rel="noopener" href="'+waLink(a)+'">💬 Escribir por WhatsApp</a><button class="hecho" data-id="'+esc(a.id)+'">'+(a.estado==="atendido"?"↩︎ Marcar pendiente":"✔︎ Atendido")+'</button></div></div>').join("")}
async function cargar(){try{const r=await fetch(base+"&formato=json",{cache:"no-store"});if(!r.ok)throw 0;const d=await r.json();const ids=new Set(d.avisos.map(a=>a.id));
if(conocidos){d.avisos.filter(a=>!conocidos.has(a.id)&&a.estado!=="atendido").forEach(a=>{beep();notificar(a)})}conocidos=ids;pintar(d.avisos)}catch(e){document.getElementById("pend").textContent="sin conexión"}}
document.getElementById("lista").addEventListener("click",async e=>{const b=e.target.closest("button[data-id]");if(!b)return;b.disabled=true;await fetch(base+"&accion=atendido&id="+encodeURIComponent(b.dataset.id),{method:"POST"});cargar()});
document.getElementById("filtro").onclick=e=>{soloPend=!soloPend;e.target.textContent="Ver: "+(soloPend?"pendientes":"todos");cargar()};
document.getElementById("sonido").onclick=async e=>{sonidoOn=true;beep();try{if("Notification"in window)await Notification.requestPermission()}catch(_){}e.target.textContent="🔔 Sonido activado"};
cargar();setInterval(cargar,15000);
</script></body></html>`;
}

async function handler(request, env) {
  const url = new URL(request.url);
  const token = url.searchParams.get("t") || "";
  const tokenOk = env.PANEL_TOKEN && token === env.PANEL_TOKEN;

  if (request.method === "GET") {
    if (!tokenOk) return new Response("No autorizado", { status: 401 });
    if (url.searchParams.get("formato") === "json") return json({ avisos: await listarAvisos(env) });
    return new Response(pagina(token), {
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
    });
  }

  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });

  if (request.method === "POST") {
    if (tokenOk && url.searchParams.get("accion") === "atendido") return marcarAtendido(env, url.searchParams.get("id") || "");
    const texto = await request.text();
    let body = {};
    try { body = JSON.parse(texto || "{}"); } catch (_) {}
    // Peticiones del panel web (POST simple, text/plain): { t, accion, id }
    if (body && body.panel) {
      if (!(env.PANEL_TOKEN && body.t === env.PANEL_TOKEN)) return json({ error: "no autorizado" }, 401);
      if (body.accion === "listar") return json({ avisos: await listarAvisos(env) });
      if (body.accion === "atendido") return marcarAtendido(env, String(body.id || ""));
      return json({ error: "acción desconocida" }, 400);
    }
    return guardarAviso(body, env);
  }

  return new Response("Método no permitido", { status: 405 });
}
