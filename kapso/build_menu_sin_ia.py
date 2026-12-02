"""Genera kapso/workflow-menu-sin-ia.json: bot de America Sport SIN IA (no gasta créditos de IA).

Menú con lista → enlace a la sección de la web. Cualquier mensaje que no sea una opción
→ "Enseguida un asesor se comunicará contigo" + aviso al encargado + pasa a humano.

Uso: python3 kapso/build_menu_sin_ia.py
"""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
FUNCION_MENU = "d2535f06-f55f-40d3-8f70-4c737b13e65a"  # kapso/functions/menu-sin-ia
NUMERO_TIENDA = "1362454746955581"          # +591 57358527
ENCARGADO = "59175389125"
PLANTILLA_AVISO_ENCARGADO = "8223f293-6de1-4305-bb7a-e1caf35d5f0e"  # aviso_encargado_pedido
# El aviso por plantilla de WhatsApp cuesta por mensaje. Desactivado: el personal se entera por correo
# (notificación "Workflow handoff" de Kapso) y responde desde la bandeja (Inbox embed) del número.
FUNCION_PANEL_AVISOS = "caf03b84-6cc3-4dfd-8774-c73175018afa"  # kapso/functions/panel-avisos → panel de Google
USAR_AVISO_PLANTILLA = __import__("os").environ.get("USAR_AVISO_PLANTILLA", "0") == "1"
WEB = "https://americasportbolivia.com"
B = f"{WEB}/index.php"
CIERRE = ("\n\nSi te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma "
          "si está disponible 🙌\nEscribe *menú* para ver otras opciones.")
HORARIO = "Atendemos de lunes a sábado de 9:00 a 20:00 y domingos de 10:00 a 14:00."

SECCIONES = [  # id, título en la lista (≤24), descripción (≤72), texto que se envía
    ("calzado_hombre", "Calzado hombre 👟", "Zapatillas, chuteras y más",
     f"👟 *Calzado para hombre*\nMira todos los modelos con precios y tallas aquí:\n{B}?tipo=CALZADO&genero=HOMBRE"),
    ("calzado_mujer", "Calzado mujer 👟", "Zapatillas, sandalias y más",
     f"👟 *Calzado para mujer*\nMira todos los modelos con precios y tallas aquí:\n{B}?tipo=CALZADO&genero=MUJER"),
    ("calzado_ninos", "Calzado niños 👟", "Zapatillas, chuteras y más",
     f"👟 *Calzado para niños*\nMira todos los modelos con precios y tallas aquí:\n{B}?tipo=CALZADO&genero=NI%C2%A5OS"),
    ("ropa", "Ropa 👕", "Poleras, shorts, buzos, calzas",
     f"👕 *Ropa deportiva*\nMira todos los modelos con precios y tallas aquí:\n{B}?tipo=ROPA"),
    ("accesorios", "Accesorios ⚽", "Pelotas, mochilas, gorras, guantes",
     f"⚽ *Accesorios*\nMira todo aquí:\n{B}?tipo=ACCESORIOS"),
    ("ofertas", "Ofertas 🔥", "Productos con descuento",
     f"🔥 *Ofertas*\nMira todos los productos con descuento aquí:\n{B}?oferta=1"),
]
# Respuestas a palabras clave (además de las secciones del menú)
EXTRAS = [  # id, nombre, texto
    ("calzado", "Calzado (todo)",
     f"👟 *Calzado*\nMira todos los modelos con precios y tallas:\n{B}?tipo=CALZADO\n\n"
     f"Por género:\n• Hombre: {B}?tipo=CALZADO&genero=HOMBRE\n• Mujer: {B}?tipo=CALZADO&genero=MUJER\n"
     f"• Niños: {B}?tipo=CALZADO&genero=NI%C2%A5OS" ),
    ("balones", "Balones",
     f"⚽ *Balones*\nMira todos los balones con precios aquí:\n{B}?familia=PELOTAS"),
    ("catalogo", "Catálogo",
     f"🛒 *Catálogo America Sport*\nTodos los productos con precios, colores y tallas:\n{WEB}\n\n"
     f"• Calzado: {B}?tipo=CALZADO\n• Ropa: {B}?tipo=ROPA\n• Accesorios: {B}?tipo=ACCESORIOS\n• Ofertas 🔥: {B}?oferta=1"),
    ("cambios", "Cambios y devoluciones",
     "🔄 *Cambios*\nPuedes cambiar tu producto por otro modelo *cualquier tarde* en la tienda (sin uso, con etiqueta y comprobante).\n"
     "No hacemos devoluciones de dinero."),
]
ENVIOS = ("🚚 ¡Sí hacemos envíos! Dentro de Santa Cruz y a otros departamentos. El costo y el tiempo dependen del destino: "
          "enseguida un asesor de America Sport se comunicará contigo para confirmarlo 🙌\n" + HORARIO)
SALUDO_CORTO = "¡Hola de nuevo! 👋 ¿En qué te ayudamos? Cuéntanos tu consulta o escribe *menú* para ver las opciones."
GRACIAS = "¡Con gusto! 🙌 Si necesitas algo más, escribe *menú* o mándanos tu consulta."
UBICACION = ("📍 *America Sport*\nCalle Colón #130, Santa Cruz de la Sierra\nhttps://maps.app.goo.gl/MiKgaevYmwHoAXeU9\n\n"
             f"🕘 {HORARIO}\n\nEscribe *menú* para ver otras opciones.")
ASESOR = f"¡Gracias por escribirnos! 🙌 Enseguida un asesor de America Sport se comunicará contigo.\n{HORARIO}"
SEGUIMIENTO = ("¡Hola de nuevo! 👋 ¿Encontraste lo que buscabas? Si te gustó algún modelo, mándanos la captura o el enlace "
               "con tu talla y un asesor te confirma. Escribe *menú* para ver las opciones.")
ANUNCIO = ("🔥 ¡Hola! Gracias por escribir a *America Sport*. Estas son nuestras ofertas disponibles, con precios y tallas:\n"
           f"{B}?oferta=1\n\nY por categoría:\n"
           f"👟 Tenis y zapatillas: {B}?familia=ZAPATILLAS\n"
           f"👕 Poleras: {B}?familia=POLERAS\n"
           f"⚽ Balones: {B}?familia=PELOTAS\n\n"
           "Si te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma 🙌\n"
           "Escribe *menú* para ver más opciones.")
MENU = ("¡Hola! 👋 Bienvenido a *America Sport*. ¿Qué estás buscando hoy?\n\n"
        f"🛒 Catálogo completo: {WEB}\n\nElige una opción o escríbenos tu consulta y un asesor te atiende.")

def nodo(id_, tipo, x, y, nombre, config):
    return {"id": id_, "type": "flow-node", "position": {"x": x, "y": y},
            "data": {"node_type": tipo, "display_name": nombre, "config": config}}

def texto(id_, x, y, nombre, mensaje):
    return nodo(id_, "send_text", x, y, nombre, {"message": mensaje})

filas = [{"id": s[0], "title": s[1], "description": s[2]} for s in SECCIONES] + [
    {"id": "ubicacion", "title": "Ubicación y horarios 📍", "description": "Calle Colón #130, Santa Cruz"},
    {"id": "asesor", "title": "Hablar con un asesor", "description": "Te atiende una persona de la tienda"},
]
etiquetas = ([s[0] for s in SECCIONES] + [e[0] for e in EXTRAS]
             + ["ubicacion", "envios", "gracias", "saludo_corto", "asesor", "humano", "menu", "sin_respuesta", "cerrar"])
etiquetas_inicio = ["anuncio"] + [e for e in etiquetas if e not in ("sin_respuesta", "cerrar")]

nodes = [
    nodo("start", "start", 0, 300, "Inicio", {}),
    # ¿El primer mensaje es el texto predeterminado del anuncio (video de tenis)?
    nodo("ruta_inicio", "decide", 120, 450, "¿Viene del anuncio?", {
        "decision_type": "function", "function_id": FUNCION_MENU, "llm_configuration": {},
        "conditions": [{"label": e, "description": e.replace("_", " ")} for e in etiquetas_inicio]}),
    texto("t_anuncio", 250, 560, "Respuesta al anuncio (ofertas)", ANUNCIO),
    nodo("menu", "send_interactive", 250, 300, "Menú", {
        "interactive_type": "list", "body_text": MENU, "list_button_text": "Ver opciones",
        "list_sections": [{"title": "America Sport", "rows": filas}]}),
    nodo("espera", "wait_for_response", 500, 300, "Esperar respuesta (2 h)", {"has_timeout": True, "timeout_seconds": 2 * 3600}),
    nodo("ruta", "decide", 750, 300, "¿Qué eligió?", {
        "decision_type": "function", "function_id": FUNCION_MENU, "llm_configuration": {},
        "conditions": [{"label": e, "description": e.replace("_", " ")} for e in etiquetas]}),
    *[texto(f"t_{s[0]}", 1050, 40 + i * 90, s[1], s[3] + CIERRE) for i, s in enumerate(SECCIONES)],
    texto("t_ubicacion", 1050, 600, "Ubicación", UBICACION),
    *[texto(f"t_{e[0]}", 1350, 40 + i * 90, e[1], e[2] + CIERRE) for i, e in enumerate(EXTRAS)],
    texto("t_envios", 1050, 940, "Envíos (avisa a un asesor)", ENVIOS),
    texto("t_gracias", 1350, 600, "Gracias", GRACIAS),
    texto("t_saludo_corto", 1350, 700, "Saludo corto (cliente que vuelve)", SALUDO_CORTO),
    texto("t_seguimiento", 1050, 700, "Seguimiento", SEGUIMIENTO),
    texto("t_asesor", 1050, 820, "Un asesor te contacta", ASESOR),
    *([nodo("aviso_encargado", "send_template", 1350, 820, "Aviso al encargado", {
        "template_id": PLANTILLA_AVISO_ENCARGADO, "phone_number_id": NUMERO_TIENDA, "to_phone_number": ENCARGADO,
        "parameters": [{"type": "BODY", "parameters": [
            {"type": "text", "parameter_name": "cliente", "text": "{{vars.cliente_nombre}}"},
            {"type": "text", "parameter_name": "telefono", "text": "+{{context.phone_number}} · Escríbele: https://wa.me/{{context.phone_number}}"},
            {"type": "text", "parameter_name": "modelo", "text": "Consulta: {{vars.aviso_mensaje}}"},
            {"type": "text", "parameter_name": "detalle", "text": "Ver el chat"},
            {"type": "text", "parameter_name": "enlace", "text": WEB},
        ]}]})] if USAR_AVISO_PLANTILLA else []),
    # Cliente interesado → guardar aviso en el panel del personal (gratis, en vez del WhatsApp pagado)
    nodo("guardar_aviso", "function", 1650, 700, "Aviso al panel del personal", {
        "function_id": FUNCION_PANEL_AVISOS, "save_response_to": "resultado_aviso"}),
    nodo("pasar_a_humano", "handoff", 1650, 820, "Pasa a un asesor", {"reason": "Consulta para un asesor"}),
]
DESTINO = {**{s[0]: f"t_{s[0]}" for s in SECCIONES}, **{e[0]: f"t_{e[0]}" for e in EXTRAS},
           "ubicacion": "t_ubicacion", "envios": "t_envios", "asesor": "t_asesor",
           "gracias": "t_gracias", "saludo_corto": "t_saludo_corto", "humano": "pasar_a_humano"}
edges = [
    {"source": "start", "target": "ruta_inicio", "label": "next"},
    {"source": "ruta_inicio", "target": "t_anuncio", "label": "anuncio"},
    {"source": "ruta_inicio", "target": "menu", "label": "menu"},
    *[{"source": "ruta_inicio", "target": DESTINO[e], "label": e} for e in etiquetas_inicio if e not in ("anuncio", "menu")],
    {"source": "t_anuncio", "target": "espera", "label": "next"},
    {"source": "menu", "target": "espera", "label": "next"},
    {"source": "espera", "target": "ruta", "label": "next"},
    *[{"source": "ruta", "target": f"t_{s[0]}", "label": s[0]} for s in SECCIONES],
    *[{"source": f"t_{s[0]}", "target": "espera", "label": "next"} for s in SECCIONES],
    {"source": "ruta", "target": "t_ubicacion", "label": "ubicacion"},
    {"source": "t_ubicacion", "target": "espera", "label": "next"},
    {"source": "ruta", "target": "menu", "label": "menu"},
    {"source": "ruta", "target": "t_seguimiento", "label": "sin_respuesta"},
    {"source": "t_seguimiento", "target": "espera", "label": "next"},
    {"source": "ruta", "target": "t_asesor", "label": "asesor"},
    # El personal ya escribió desde el teléfono de la tienda → el bot no responde nada.
    {"source": "ruta", "target": "pasar_a_humano", "label": "humano"},
    *[{"source": "ruta", "target": f"t_{e[0]}", "label": e[0]} for e in EXTRAS],
    *[{"source": f"t_{e[0]}", "target": "espera", "label": "next"} for e in EXTRAS],
    {"source": "ruta", "target": "t_gracias", "label": "gracias"},
    {"source": "t_gracias", "target": "espera", "label": "next"},
    {"source": "ruta", "target": "t_saludo_corto", "label": "saludo_corto"},
    {"source": "t_saludo_corto", "target": "espera", "label": "next"},
    {"source": "ruta", "target": "t_envios", "label": "envios"},
    {"source": "t_envios", "target": "aviso_encargado" if USAR_AVISO_PLANTILLA else "guardar_aviso", "label": "next"},
    *([{"source": "t_asesor", "target": "aviso_encargado", "label": "next"},
       {"source": "aviso_encargado", "target": "pasar_a_humano", "label": "next"}] if USAR_AVISO_PLANTILLA
      else [{"source": "t_asesor", "target": "guardar_aviso", "label": "next"}]),
    {"source": "guardar_aviso", "target": "pasar_a_humano", "label": "next"},
]
wf = {"workflow": {"name": "America Sport - Menú sin IA", "slug": "america-sport-menu-sin-ia",
                   "description": "Bot sin IA: menú con enlaces a la web; consultas libres pasan a un asesor con aviso al encargado.",
                   "definition": {"nodes": nodes, "edges": edges}}}
ids = {n["id"] for n in nodes}
for e in edges: assert e["source"] in ids and e["target"] in ids, e
for n in filas: assert len(n["title"]) <= 24 and len(n["description"]) <= 72, n
assert len(MENU) <= 1024
salida = ROOT / "kapso" / "workflow-menu-sin-ia.json"
salida.write_text(json.dumps(wf, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"OK {salida.relative_to(ROOT)} — {len(nodes)} nodos, {len(edges)} flechas")
