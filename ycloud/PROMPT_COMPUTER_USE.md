# Prompt para la otra sesión (computer use / Claude in Chrome)

> Copia TODO el texto de abajo en una sesión de Claude que pueda usar tu computadora o tu navegador (Claude Desktop con *computer use* o con *Claude in Chrome*). Antes, en Chrome, inicia sesión en **business.facebook.com** (con el administrador de "America Sport Bolivia") y en **YCloud**.

---

Eres mi asistente con acceso a mi navegador. Necesito que **arregles un error de permisos de WhatsApp en YCloud** y, cuando esté resuelto, que configures el bot. Antes de cada acción dime en una línea qué vas a hacer, y muéstrame captura de cada pantalla importante. **Pregúntame antes de cualquier paso que no se pueda deshacer.**

## Contexto
- Negocio: **America Sport** · Business Manager: **"America Sport Bolivia"** (ID **1629950537697844**).
- Número: **+591 57358527** · Cuenta de WhatsApp (WABA) **4662212860767433** · Phone number ID **1362454746955581**.
- Está en **coexistencia** con la app WhatsApp Business del teléfono de la tienda.
- Antes estaba en **Kapso**; se desconectó, se quitó el cobro de Kapso y se conectó a **YCloud**. En YCloud el número aparece **Connected**, calidad **High**, plan **Free**. En Meta, YCloud figura como socio con **Acceso total** en la Messaging account "America Sport". Kapso ya no aparece como socio.
- **Problema:** todo envío desde YCloud falla con **(#131005) Access denied — "There was a problem with the access token or permissions you are using for the API call."** (requestId de ejemplo `req_2NhUMA0Cad8UUCpuE6rJlp`).
- Hay otro número en el mismo portafolio, **+591 57355796 "America Sport 2"**: **NO lo toques**.

## Parte 1 — Arreglar el error 131005

Haz estos pasos en orden y detente en cuanto uno lo resuelva (te diré si la prueba funcionó).

### 1. Enrutamiento de conversaciones en Meta
1. Abre https://business.facebook.com/latest/settings/whatsapp_business_presence
2. Selecciona **+591 57358527**.
3. Busca la opción **"Conversation routing" / "Enrutamiento de conversaciones" / "Message routing"**. Revisa: pestañas del número, el botón **"…"** de arriba a la derecha (junto a la X), la Messaging account "America Sport" (**View Messaging account**) y **WhatsApp Manager** (https://business.facebook.com/wa/manage/phone-numbers → número → configuración).
4. Si la encuentras: **Manage/Administrar** → elige **YCloud** en **todas** las categorías (mensajes de clientes y respuestas a anuncios, marketing, utilidad, llamadas) → **Apply/Aplicar**. Captura antes y después.
5. Si no existe en ninguna parte, dímelo con capturas y sigue al paso 2.

### 2. Apps e integraciones con acceso
1. En Business Settings revisa **Integraciones / Apps conectadas** (o **Cuentas → Apps**) y **Usuarios del sistema**.
2. Dime qué apps tienen acceso a la cuenta de WhatsApp **4662212860767433** (busca Kapso y YCloud) y con qué permisos (`whatsapp_business_messaging`, `whatsapp_business_management`).
3. Si **Kapso** todavía tiene acceso a esa cuenta, **pregúntame** antes de quitarlo.

### 3. Volver a autorizar la conexión desde YCloud
(Solo si los pasos 1 y 2 no lo resolvieron.)
1. En YCloud → **WhatsApp Manager → WhatsApp accounts**. Prueba el ícono **⇄** junto a "Manage Template" y el engranaje **⚙** del número: busca **Reconnect / Re-authorize / Sync**.
2. Si no hay opción, **pregúntame** y luego haz **+ Create Channel → WhatsApp Business APP Coexistence → Get started → I'm ready to start → Connect with Facebook**, con el mismo portafolio y número **+591 57358527**.
3. En la ventana de Facebook **acepta TODOS los permisos** (no desmarques nada) y al final presiona **Finish** — **nunca cierres la ventana con la X**.
4. Si en algún momento pide escanear un QR con el teléfono de la tienda, avísame y espera.

### 4. Prueba
Después de cada cambio, dime "listo para probar" y espera: yo hago una prueba de envío por la API (o te digo que escribas desde YCloud Inbox a +591 77213515). **No envíes mensajes de prueba por tu cuenta.**

### 5. Si nada funciona
Abre el soporte de YCloud y envía:
> Sending from +59157358527 (WABA 4662212860767433, phone number ID 1362454746955581) fails with (#131005) Access denied — "problem with the access token or permissions". YCloud is assigned as partner with full control on the Messaging account. Number migrated via WhatsApp Business App coexistence from another BSP (Kapso, funding revoked). Status Connected, quality High. Example requestId: req_2NhUMA0Cad8UUCpuE6rJlp. Please check the token/permissions and conversation routing.

## Parte 2 — Configurar el bot (solo cuando la prueba funcione)
Sigue el archivo **`ycloud/PROMPT_MAESTRO.md`** (te lo pego a continuación o te lo paso aparte): crear el Rule-based Agent "Asistente America Sport", el perfil, los 12 flujos con sus palabras clave y textos, mostrarme el resumen antes de publicar, y probar.

## Reglas
- No desconectes el número de la app WhatsApp Business ni lo borres de Meta o YCloud.
- No toques el número +591 57355796.
- No cambies facturación, métodos de pago, plan ni datos legales del negocio.
- No quites socios, apps ni permisos sin preguntarme.
- No envíes mensajes ni campañas por tu cuenta.
- Si una pantalla no coincide con estas instrucciones, descríbela, manda captura y pregúntame.
- Al final dame un informe: qué cambiaste, qué encontraste, capturas, y qué quedó pendiente.
