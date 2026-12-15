# America Sport – Chatbot de WhatsApp (Kapso)

Contenido del asistente virtual de **America Sport** (tienda de ropa deportiva) para cargar en [Kapso](https://app.kapso.ai).

- **Cuenta Kapso:** `nexo.marketing.bo+americasport@gmail.com`
- **Estado:** listo para cargar. Pendiente: tarifas y plazos de envío (por ahora los confirma un asesor).

## Archivos

| Archivo | Para qué sirve | Dónde va en Kapso |
|---|---|---|
| `chatbot/prompt-sistema.md` | Personalidad y reglas del asistente | Instrucciones / system prompt del agente |
| `chatbot/datos-tienda.md` | Datos de la tienda (horarios, pagos, cambios) | Base de conocimiento |
| `chatbot/enlaces-catalogo.md` | Cómo armar enlaces a modelos y secciones de la web | Base de conocimiento |
| `chatbot/preguntas-frecuentes.md` | Respuestas a preguntas comunes | Base de conocimiento |
| `chatbot/flujo-conversacion.md` | Menú y flujo de la conversación | Flujo (flow builder) |

## Pasos

1. (Opcional) Cuando estén definidos, agregar costos y plazos de envío en `datos-tienda.md`.
2. Crear el proyecto **America Sport** en Kapso y conectar el número de WhatsApp Business.
3. Pegar `prompt-sistema.md` en las instrucciones del agente.
4. Subir `datos-tienda.md`, `enlaces-catalogo.md` y `preguntas-frecuentes.md` a la base de conocimiento.
5. Armar el menú según `flujo-conversacion.md`.
6. Probar con el checklist de abajo antes de publicar.

## Checklist de pruebas

- [ ] Saluda y muestra el menú al primer mensaje
- [ ] Responde horarios, ubicación y pago por QR correctamente
- [ ] Manda el enlace correcto al preguntar por un modelo o sección (probar marca + producto + género)
- [ ] Explica bien la política de cambios (tardes, sin devoluciones)
- [ ] No inventa precios ni stock que no estén en los datos
- [ ] Deriva a un asesor humano cuando se le pide
- [ ] Responde bien fuera de horario

## Regla fija del proyecto
**Todo lo que el bot no sepa responder se avisa al personal** (encargado +591 75389125) y la conversación pasa a una persona. Aplica a los dos bots:
- Menú sin IA: cualquier mensaje que no sea una opción del menú → aviso + asesor.
- Agente con IA: `siguiente = asesor` (dudas, envíos, reclamos, pagos, "hablar con una persona") → aviso + asesor; `siguiente = consulta` (modelo que no existe) → aviso y sigue la conversación. Sin `handoff_to_human`: toda derivación pasa por el aviso.

## Avisos al personal (sin costo)
- El bot **ya no manda el aviso por plantilla de WhatsApp** (costaba ~USD 0,0113 cada uno). Se reactiva con `USAR_AVISO_PLANTILLA=1 python3 kapso/build_menu_sin_ia.py`.
- **Panel de clientes interesados (Netlify, gratis):** https://americasport-avisos.netlify.app/?k=CLAVE (la clave del panel se guarda fuera del repo). Código en `netlify-avisos/` (página `public/index.html` + función `netlify/functions/avisos.mjs` con Netlify Blobs). El bot llama a la función de Kapso `kapso/functions/panel-avisos`, que reenvía cada aviso a `POST /api/aviso` (secretos de Kapso `AVISOS_URL` y `AVISOS_CLAVE`; variables de Netlify `AVISOS_CLAVE` y `PANEL_CLAVE`). Publicar: `netlify deploy --prod --site americasport-avisos --dir public --functions netlify/functions`.
- `google/panel-avisos/` es la versión alternativa con Google Apps Script (no en uso).
- **Bandeja del personal:** enlace de *Inbox embed* de Kapso (alcance: número +591 57358527, español). El personal lo abre en el celular y responde **como la tienda**, sin cuenta de Kapso. El enlace es secreto: se gestiona en Kapso → Inbox Embeds ("Personal America Sport").
- **Notificación:** correo automático de Kapso con el evento `workflow.execution_handoff` (cuando el bot pasa la conversación a una persona) a un correo compartido del personal.
- `kapso/functions/panel-avisos/` es un panel propio alternativo (guarda avisos en KV); no está en uso porque Kapso solo acepta POST en `/invoke` y no envía CORS.

## Bot activo ahora: menú sin IA

Para no gastar créditos de IA, el número +591 57358527 está atendido por **"America Sport - Menú sin IA"** (`kapso/build_menu_sin_ia.py` → `kapso/workflow-menu-sin-ia.json`, función `kapso/functions/menu-sin-ia`):
- Menú en lista (calzado hombre / mujer / niños, ropa, accesorios, ofertas, ubicación, asesor) → enlace a esa sección de la web.
- Cualquier mensaje que no sea una opción (texto, foto, enlace) → "Enseguida un asesor se comunicará contigo" + aviso al encargado (+591 75389125) + pasa a humano.
- **Palabras clave** (en `kapso/functions/menu-sin-ia/index.js`, `PALABRAS_CLAVE`), también en el primer mensaje:
  | Si escribe… | Responde |
  |---|---|
  | ubicación, dirección, mapa, dónde están, horario, abren, domingo | Dirección, mapa y horarios |
  | catálogo, página, web, link, precio, cuánto, tallas, modelos | Catálogo completo con secciones |
  | oferta, descuento, Black Friday, promo, rebaja | Ofertas |
  | zapatillas, tenis, chuteras, sandalias, crocs, Nike, Adidas… (+ hombre / mujer / niño) | Calzado (o de ese género) |
  | polera, short, buzo, calza, chamarra, conjunto | Ropa |
  | pelota, balón | Balones |
  | mochila, gorra, guantes, canilleras… | Accesorios |
  | cambio, devolución, garantía | Política de cambios |
  | envío, delivery, provincia, Cochabamba, La Paz… | "Sí hacemos envíos" + **aviso al encargado** + asesor |
  | asesor, persona, humano, reclamo | **Aviso al encargado** + asesor |
  | gracias, ok, listo, 👍 | "¡Con gusto!" |
- Lo que no coincide con nada → aviso al encargado + asesor (regla fija). "menú" → menú; "hola" → saludo corto.
- **Cliente que vuelve** (ya hay mensajes del bot en el historial): no se repite la bienvenida ni la respuesta al anuncio.
- **Recordatorio:** sin respuesta en 2 h → uno solo por cliente; luego se cierra.
- **Intervención humana:** si el personal escribió al cliente desde la app WhatsApp Business del teléfono de la tienda (mensajes con `origin: "business_app"`) en las últimas 24 h, el bot no responde ni manda recordatorio (camino `humano` → pasa a humano en silencio). Desde la bandeja de Kapso hay que tocar *Handoff* antes de escribir.
- Prueba: `node tests/probar_menu_sin_ia.mjs`.

El agente con IA (abajo) sigue guardado en Kapso con su disparador **apagado**. Para volver a usarlo: activar su disparador y apagar el del menú sin IA (solo uno puede estar activo por número).

## Agente en Kapso

El agente **"America Sport - Asistente WhatsApp"** (slug `america-sport-asistente`) está **activo** en Kapso, en el número **+591 57358527**.

- Workflow: Inicio → agente IA "Asistente de America Sport" (Claude Haiku 5.5, el modelo más económico) → *(cliente elige un modelo)* → **aviso al encargado** (+591 75389125) → **pasa a humano** para confirmar stock.
- **Seguimiento:** después de cada respuesta del asistente, el flujo espera. Si el cliente no contesta en **2 h**, se le manda un mensaje de seguimiento (uno solo); si sigue sin contestar 20 h más, la conversación se cierra. Tiempos y texto en `kapso/build_workflow.py` (`ESPERA_SEGUIMIENTO_SEG`, `SEGUIMIENTO`). La función `kapso/functions/ruta-conversacion` decide cada camino.
- **Aviso al encargado:** plantilla de Meta `aviso_encargado_pedido` (cliente, teléfono, modelo, talla/color, enlace). Aprobada por Meta y activa. El nodo usa el id interno de Kapso de la plantilla (`PLANTILLA_AVISO_ENCARGADO`), que se obtiene agregando un nodo "Send template" en el lienzo y leyendo la definición.
- **Atiende a todos los clientes** en +591 57358527. El filtro de números de prueba (`kapso/functions/filtro-numeros/index.js`) está desactivado; se vuelve a poner con `USAR_FILTRO=1 python3 kapso/build_workflow.py`.
- Herramientas: `buscar_productos` (función propia), hora actual, pasar con un humano, esperar al cliente y contexto de WhatsApp.
- El prompt, los datos, los enlaces y las preguntas frecuentes van en las instrucciones del agente.

### Función `buscar_productos`
Código en `kapso/functions/buscar-productos/index.js` (Kapso Function, Cloudflare Worker). Recibe filtros (marca, familia, deporte, género, tipo, oferta y texto del modelo) y:
1. arma el enlace con la codificación correcta (espacios, Ñ),
2. revisa que la sección tenga productos (reintenta si la web responde vacía),
3. devuelve hasta 8 modelos con nombre, enlace y precio normal y de oferta,
4. si no hay productos, quita los mínimos filtros posibles y avisa (`exacto: false`).

### Actualizar el agente
1. Editar los archivos de `chatbot/`.
2. `python3 kapso/build_workflow.py` → regenera `kapso/workflow-america-sport.json`.
3. Subir la definición a Kapso (PATCH `/platform/v1/workflows/{id}` con `lock_version`).

### Pruebas
- `python3 tests/verificar_enlaces.py` → datos clave del prompt y enlaces del catálogo.
- `node tests/probar_buscar_productos.mjs` → función de búsqueda contra la web real.
- `node tests/probar_filtro_numeros.mjs` → filtro de números.
- `node tests/probar_ruta_conversacion.mjs` → ruta de conversación (pedido / esperar / seguimiento).

### Activarlo
En Kapso: abrir el workflow → agregar el disparador *Inbound message* con el número de WhatsApp → activar. Probar primero con el número sandbox.
