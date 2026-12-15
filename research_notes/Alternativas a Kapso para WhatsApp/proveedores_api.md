# Proveedores API de WhatsApp (BSPs) orientados a desarrolladores como alternativas a Kapso: tienda pequeña en Bolivia, 2026

Metodología: en esta sesión estaba bloqueado el acceso directo a webs (WebFetch falló con DNS en kapso.ai, kapso.com, docs.kapso.ai, ycloud.com y 360dialog.com). Por eso todo lo de abajo viene de fragmentos de búsqueda que citan páginas oficiales y comparativas de terceros de 2026. Conviene revisar cada precio en vivo antes de decidir. Escenario supuesto: 50–100 conversaciones/día, unos 5–10 mil mensajes/mes (entrantes + salientes), un solo número boliviano (+591).

Contexto de las tarifas de Meta (Bolivia = zona "Resto de Latinoamérica"):
- Bolivia está en el grupo de tarifas "Rest of Latin America" de Meta. Varias fuentes dan USD 0.0740 por mensaje marketing y USD 0.0113 por utility/authentication en la tabla vigente desde el 1-oct-2026 — [srileo](https://srileo.com/tools/whatsapp-api-pricing-calculator/rest-of-latin-america/); [WhatSetter](https://www.whatsetter.com/blog/whatsapp-business-api-pricing). Las fuentes no coinciden: HighLevel da 0.0777/0.0119 hasta el 30-sep-2026 — [HighLevel](https://help.gohighlevel.com/support/solutions/articles/155000001428-whatsapp-pricing-billing-and-rebilling-guide); Gallabox, 0.0851/0.0130 — [Gallabox](https://docs.gallabox.com/pricing-and-billing/whatsapp-pricing/rate-card); una página más vieja de wappbiz, 0.0925/0.0142 (probablemente desactualizada) — [wappbiz](https://www.wappbiz.com/blogs/whatsapp-business-latest-pricing-update/).
- Cambio de Meta desde el 1-oct-2026: los mensajes de servicio (no plantilla) vuelven a cobrarse después de 1.000 gratis por número al mes, y los utility enviados dentro de la ventana de atención también se cobran — [Kapso docs](https://docs.kapso.ai/docs/whatsapp/pricing-faq); [búsqueda resumiendo ycloud.com/pricing](https://www.ycloud.com/pricing). Es algo nuevo e importante para un bot de atención que responde mucho. No encontré la tarifa exacta de mensaje de servicio para Resto de LatAm; verificar en el rate card oficial de Meta.

## 1. Plan más barato que sirve, cuota mensual, niveles gratis y límites

### Takeaway
Para 5–10 mil mensajes/mes, el plan útil más barato es **Kapso Pro a USD 25/mes** (Kapso Free queda corto con su tope de 2.000 mensajes). **YCloud Free (USD 0)** puede alcanzar si su límite de conversaciones no molesta; si no, **YCloud Growth cuesta USD 39/mes con pago anual** (probablemente unos USD 52 con pago mensual). **Twilio y Gupshup no cobran cuota fija** pero cobran por mensaje. **360dialog empieza en €49 por número al mes**, la opción fija más cara para este volumen.

### Cited Findings
**Kapso (referencia)**
- Free: 2.000 mensajes/mes, 1 número conectado (más número sandbox de Kapso), 1 GB de almacenamiento de medios — [Kapso pricing](https://kapso.com/pricing); [Kapso docs pricing FAQ](https://docs.kapso.ai/docs/whatsapp/pricing-faq).
- Kapso cuenta todos los mensajes, entrantes y salientes, contra el límite del plan — [Kapso docs](https://docs.kapso.ai/docs/whatsapp/pricing-faq) (vía resumen de búsqueda).
- Pro: USD 25/mes, 100.000 mensajes/mes, 3 números incluidos, número extra USD 10; excedente USD 0.002/mensaje — [Kapso blog: precios API WhatsApp 2026](https://kapso.com/blog/whatsapp-api-pricing-2026); [Zernio](https://zernio.com/blog/whatsapp-business-api-providers).
- Platform: USD 299/mes, 1.000.000 mensajes/mes, 50 números, onboarding white-label para clientes, facturación centralizada de Meta — [Kapso pricing](https://kapso.com/pricing); [Kapso blog](https://kapso.com/blog/whatsapp-api-pricing-2026). El resumen de búsqueda advirtió que el precio de USD 299 de Platform aparecía en los datos estructurados de la página de precios; no se pudo confirmar visualmente.
- Un listado de agentsindex.ai muestra Pro con 1.000.000 de mensajes, en conflicto con las fuentes oficiales (posible error) — [agentsindex](https://agentsindex.ai/kapso).

**YCloud**
- Planes: Free USD 0; Growth USD 39/mes; Pro USD 89/mes; Enterprise USD 399/mes; anual USD 468 / 1.068 / 4.788 — [YCloud pricing](https://www.ycloud.com/pricing). Ojo: 468/12 = 39, así que USD 39 parece ser el precio con pago anual. Otro listado dice "paid from $52/month, or $39/month billed yearly" — [dualhook](https://dualhook.com/best-whatsapp-coexistence-providers). La app de Shopify de YCloud también muestra Growth a USD 52/mes — [Shopify app](https://apps.shopify.com/ycloud-wa-chat).
- Free: 1 miembro del equipo, 2 canales, 500K créditos de IA/mes — [YCloud pricing](https://www.ycloud.com/pricing). Una reseña de terceros dice que el Free es "Free Forever for testing, with 250 conversations/month", lo que contradice la afirmación de YCloud de flujos ilimitados en Free — [eesel](https://www.eesel.ai/blog/whatsapp-business-api-providers) (vía resumen de búsqueda); [blog YCloud vs 360dialog](https://www.ycloud.com/blog/ycloud-vs-360dialog).
- Growth: 5M créditos de IA/mes, contactos ilimitados, soporte por tickets con respuesta humana, 2 miembros, 3 canales — [YCloud pricing](https://www.ycloud.com/pricing); [calculadora de planes YCloud](https://www.ycloud.com/plan-calculator). Pro incluye 6 miembros — [QuickWA](https://quickwa.com/blog/best-whatsapp-business-api-provider-comparison).

**360dialog**
- Desde €49/mes por número: Regular €49, Premium €99, High Throughput €249 (otra fuente dice €249 o US$299) por número al mes — [360dialog pricing](https://360dialog.com/pricing); [ChatMitra](https://chatmitra.com/chatmitra-vs-360dialog/); [srileo](https://srileo.com/tools/whatsapp-bsp-comparison/360dialog/). G2 menciona además un nivel "Scale" de €500 — [G2](https://www.g2.com/products/360dialog/reviews).
- No encontré nivel gratis (solo sandbox/prueba; no verificado).

**Twilio**
- Sin cuota mensual. Tarifa de plataforma WhatsApp "desde USD 0.005 por mensaje", entrante y saliente, más las tarifas de Meta; USD 0.001 por mensaje fallido — [Twilio messaging pricing](https://www.twilio.com/en-us/pricing/messaging); [getkanal](https://getkanal.com/blog/twilio-whatsapp-pricing); [dualhook](https://dualhook.com/best-whatsapp-coexistence-providers).
- Ejemplo calculado: 10.000 mensajes × 0.005 = **USD 50/mes** de tarifa Twilio, más Meta.

**Gupshup**
- Autoservicio: sin cuota mensual, recarga prepaga mínima de USD 10, USD 0.001 por mensaje (entrante y saliente) más Meta — [getmacha](https://www.getmacha.com/blog/gupshup-ai-complete-guide); [wabulksend](https://wabulksend.com/gupshup-pricing); [pingmyusers](https://pingmyusers.com/providers/gupshup).
- Ejemplo calculado: 10.000 mensajes × 0.001 = **USD 10/mes** más Meta. El precio enterprise no se publica.

### Inferences
- Costo mensual estimado de plataforma para unos 10k mensajes (sin Meta): Kapso Pro USD 25 · YCloud Free USD 0 (si el límite de conversaciones lo permite) / Growth USD 39–52 · Gupshup unos USD 10 · Twilio unos USD 50 (más USD 0.0025 por ejecución de Studio si se usa Studio, ver sección 3) · 360dialog unos USD 53+ (€49).
- Por costo, para un bot de bajo volumen Gupshup es el más barato en tarifa de plataforma. Kapso Pro es lo más barato con builder + inbox incluidos y precio fijo predecible.

### Gaps
- No pude confirmar con la página en vivo el límite exacto de conversaciones/mensajes de YCloud Free (250 conv/mes es dato de terceros).
- No pude verificar visualmente el precio actual en euros de 360dialog ni su equivalente en USD.

## 2. Markup / tarifa por mensaje sobre Meta y facturación (wallet / prepago)

### Takeaway
Kapso, YCloud y 360dialog dicen **no aplicar markup** a las tarifas de Meta. Twilio cobra **USD 0.005 por mensaje** y Gupshup **USD 0.001 por mensaje**, en ambos sentidos. Gupshup además tendría un markup sobre marketing que las fuentes describen de forma contradictoria. YCloud y Gupshup cobran a Meta vía wallet prepago. 360dialog y Kapso facturan a Meta aparte; Kapso tiene un modo "partner_managed".

### Cited Findings
- Kapso: "AI, Meta fees, and usage billed separately". Las plantillas las cobra Meta aparte — [Kapso pricing](https://kapso.com/pricing); [Kapso docs](https://docs.kapso.ai/docs/whatsapp/pricing-faq). La API de setup links tiene `meta_billing_mode: partner_managed`, lo que sugiere que Kapso puede facturar Meta de forma centralizada (Platform anuncia "centralized Meta billing") — [Kapso docs setup links](https://docs.kapso.ai/docs/platform/setup-links/create-and-configure); [Kapso pricing](https://kapso.com/pricing).
- YCloud: "charges the WhatsApp message rates published by Meta, with no additional markup". Mensajería y llamadas se cobran aparte según uso — [YCloud pricing](https://www.ycloud.com/pricing); [YCloud WhatsApp API "0% Message Markup"](https://www.ycloud.com/whatsapp-business-api). Funcionamiento: se recarga una wallet y YCloud descuenta la tarifa de Meta — [quickwa](https://quickwa.com/blog/best-whatsapp-business-api-provider-comparison) (vía resumen). La afirmación de "cero markup" es del propio YCloud y no hay verificación independiente.
- 360dialog: "no markup on Meta fees, no hidden costs". Las tarifas de Meta se facturan aparte — [360dialog pricing](https://360dialog.com/pricing); [getkanal](https://getkanal.com/blog/whatsapp-business-api-providers-compared).
- Twilio: USD 0.005 por mensaje entrante y saliente más Meta. Meta no cobra los entrantes, así que en una cuenta de soporte cerca de la mitad de la tarifa Twilio corresponde a tráfico que Meta no cobraría — [getkanal](https://getkanal.com/blog/twilio-whatsapp-pricing); [Twilio pricing](https://www.twilio.com/en-us/pricing/messaging). Add-ons (acortar enlaces, tracking de clics, programación): USD 0.015 por mensaje, los primeros 1.000/mes gratis — [Zernio](https://zernio.com/blog/twilio-whatsapp-pricing-breakdown-what-it-really-costs) (vía resumen).
- Gupshup: USD 0.001 por mensaje, Meta pasado al costo, wallet prepaga en USD — [getmacha](https://www.getmacha.com/blog/gupshup-ai-complete-guide); [pingmyusers](https://pingmyusers.com/providers/gupshup). Markup sobre marketing, **contradictorio**: una fuente dice 6% sobre la tarifa de marketing de Meta vía Cloud API desde el 1-ene-2026, otra dice USD 0.000708 fijo por mensaje de marketing que no pasa por MM Lite, otra dice que no hay markup en marketing. Una tabla muestra valores por país (EE. UU. 0.0015, Brasil 0.0038, México 0.0018) — [codingclave](https://codingclave.com/blog/gupshup-whatsapp-pricing-india-2026); [thinkaiworks](https://thinkaiworks.com/whatsapp-business-api-providers/); [mark360](https://mark360.ai/blog/whatsapp-api-pricing-comparison-providers-2026).
- Comparativas de terceros: YCloud dice que Wati cobra hasta 20% de markup e Infobip unos 39% más (son cifras de marketing de YCloud) — [YCloud blog Wati](https://www.ycloud.com/blog/wati-pricing); [YCloud vs Infobip](https://www.ycloud.com/vs-infobip).

### Inferences
- Con una tienda que manda pocas plantillas de marketing, el costo dominante será la plataforma más los mensajes de servicio por encima de 1.000/mes (regla nueva de Meta). Twilio penaliza doble porque cobra los entrantes.
- Para el markup de Gupshup sobre marketing en Bolivia no hay cifra confirmada.

### Gaps
- No encontré la tabla oficial de markup de Gupshup para Bolivia / Resto de LatAm.
- No encontré cómo factura Kapso Free/Pro a Meta: ¿tarjeta directa en Meta Business Manager o vía Kapso? Solo Platform anuncia facturación centralizada.

## 3. Constructor no-code de chatbots/flujos, inbox para el personal

### Takeaway
**Kapso** (workflows ilimitados desde Free, inbox standalone/embebido) y **YCloud** (flow builder visual y flujos ilimitados en Free, inbox/CRM) traen builder + inbox. **Twilio** ofrece Studio (low-code, se paga por ejecución) y Flex (contact center, caro y complejo). **360dialog** es solo API; el inbox hosteado solo viene en Premium (€99). **Gupshup** tiene Bot Studio en su consola, pero no está disponible en la vía partner.

### Cited Findings
- Kapso: "Unlimited workflows and unlimited AI agents" desde Free. Inbox standalone en inbox.kapso.ai para invitar agentes sin exponer workflows ni API keys, más inbox embebible por iframe — [Kapso pricing](https://kapso.com/pricing); [Kapso docs Inbox](https://docs.kapso.ai/docs/platform/inbox).
- YCloud: flujos de chatbot ilimitados y flow builder visual incluidos en el plan Free — [YCloud vs 360dialog](https://www.ycloud.com/blog/ycloud-vs-360dialog). El Free trae 1 solo asiento; para sumar personal hay que pasar a pago — [YCloud pricing](https://www.ycloud.com/pricing).
- 360dialog: "API infrastructure — webhook message delivery, message sending API, template management — but no user interface, automation builder or inbox". Requiere un front-end de terceros — [bossbot](https://bossbot.uk/blog/360dialog-alternative-2026); [Social Intents](https://www.socialintents.com/360dialog-alternative.html). Sin embargo existe un "360dialog Inbox": Premium trae "Hosted Inbox (assignment, tags, search, quick replies)" y Regular es solo API — [360dialog Inbox](https://360dialog.com/inbox); [ChatMitra](https://chatmitra.com/chatmitra-vs-360dialog/).
- Twilio Studio: 1.000 ejecuciones de flujo/mes gratis, después USD 0.0025 por ejecución — [Twilio Support](https://support.twilio.com/hc/en-us/articles/360007778033-How-Does-Twilio-Studio-Pricing-Work). Hay tutorial de menú de soporte con WhatsApp + Studio — [Twilio docs](https://www.twilio.com/docs/studio/tutorials/customer-support-menu). La derivación a humanos se hace con el widget SendToFlex hacia Flex — [Twilio docs Flex](https://www.twilio.com/docs/flex/developer/messaging/inbound-messages-channels).
- Gupshup: Bot Studio low-code para tareas basadas en reglas; los AI Agents se venden como despliegues enterprise — [respond.io](https://respond.io/blog/best-whatsapp-chatbots) (vía resumen). Los docs de partner dicen que "bot studio, journey builder" están en la consola y "not available to partners as of now" (página de hace ~1 año) — [Gupshup partner docs](https://partner-docs.gupshup.io/docs/introduction).

### Inferences
- Para un principiante que no quiere mantener servidor, Kapso y YCloud son los únicos de la lista con builder + inbox listos a bajo costo. 360dialog, Twilio y Gupshup llevan, en la práctica, a programar un backend propio o pagar otra herramienta (Chatwoot, etc.).
- Las notificaciones al personal vía plantilla son posibles en todos por API. Con Kapso/YCloud se pueden armar desde el builder (no verificado nodo por nodo).

### Gaps
- No confirmé nodo por nodo (botones, listas, keyword triggers, handoff, envío de plantilla al staff) en cada builder.

## 4. Soporte de IA (agente integrado, modelo, costo)

### Takeaway
**YCloud** incluye agentes de IA (RAG) con créditos: 500K/mes en Free y 5M en Growth. **Kapso** tiene agentes ilimitados en workflows, pero el uso de IA se cobra aparte; además trae "Kapso Agent", un asistente para construir flujos. Twilio, 360dialog y Gupshup autoservicio no tienen agente listo a bajo costo.

### Cited Findings
- YCloud: los créditos de IA se consumen cuando los AI Agents dan la bienvenida o responden. La calculadora estima unos 30.000 créditos por conversación simple y unos 175.000 por conversación compleja — [calculadora YCloud](https://www.ycloud.com/plan-calculator); [YCloud pricing](https://www.ycloud.com/pricing). Agentes basados en RAG — [YCloud blog](https://www.ycloud.com/blog/best-ai-chat-agents). Una reseña de terceros califica su IA nativa como limitada — [eesel](https://www.eesel.ai/blog/whatsapp-business-api-providers).
- Kapso: nodo Agent en workflows para hablar con clientes, y "Kapso Agent" para construir/depurar workflows, plantillas, Flows e inbox. Los costos de IA se facturan aparte — [Kapso Agent](https://kapso.com/kapso-agent); [Kapso pricing](https://kapso.com/pricing).
- Gupshup: AI Agents como despliegues enterprise — [respond.io](https://respond.io/blog/best-whatsapp-chatbots).

### Inferences
- Cálculo propio: con los créditos de YCloud, Free (500K) da para unas 16 conversaciones simples de IA al mes y Growth (5M) para unas 166. No alcanza para 50–100 conversaciones/día con IA en todas; harían falta créditos extra o un plan superior.

### Gaps
- No encontré qué modelo LLM usan YCloud o Kapso, ni el precio de los créditos extra de IA de YCloud o del uso de IA de Kapso.

## 5. Coexistencia con la app WhatsApp Business

### Takeaway
**Soportan coexistencia: Kapso, YCloud, 360dialog y Gupshup** (con restricciones). **Twilio no la soporta** según terceros (oct-2026).

### Cited Findings
- Kapso: los docs de setup listan coexistencia a 20 mensajes/s; una guía de Konektor dice unos 5 mensajes/s y que la conexión a veces se cae sola (conflicto) — [Kapso docs setup links](https://docs.kapso.ai/docs/platform/setup-links/create-and-configure); [Konektor](https://konektor.id/en/docs/partner/kapso).
- YCloud: soporta WhatsApp Calling y coexistencia con la Business App — [YCloud vs 360dialog](https://www.ycloud.com/blog/ycloud-vs-360dialog); [dualhook](https://dualhook.com/best-whatsapp-coexistence-providers).
- 360dialog: soporta coexistencia a 20 msg/s fijos sin importar el nivel. Con coexistencia no hay OBA (insignia azul), migración WABA a WABA, cambio de foto de perfil después del onboarding ni Calling API — [dualhook](https://dualhook.com/best-whatsapp-coexistence-providers); [ZapClaw vs 360dialog](https://zapclaw.app/zapclaw-vs-360dialog.html).
- Gupshup: docs oficiales "Coex – Onboarding Business App users", con historial sincronizado — [Gupshup docs](https://docs.gupshup.io/docs/coex). Requisitos citados: cuenta de la app con al menos 3 meses de antigüedad y uso activo, sin método de pago en la Business App, país soportado. Gupshup advierte inconsistencias del lado de Meta (historial, sincronización de contactos, ecos) — [dualhook dev guide](https://dualhook.com/whatsapp-coexistence-for-developers). Chakra (competidor) dice que Gupshup no la soporta, lo que contradicen los docs oficiales — [Chakra](https://chakrahq.com/article/whatsapp-coexistence-chakra-twilio-migrate-change).
- Twilio: "does not support WhatsApp Coexistence as of October 2026"; hay que borrar la cuenta WhatsApp del número para usarlo en Twilio — [dualhook](https://dualhook.com/best-whatsapp-coexistence-providers); [Chakra](https://chakrahq.com/article/whatsapp-coexistence-chakra-twilio-migrate-change). No confirmado en docs oficiales de Twilio.

### Gaps
- No pude confirmar si Bolivia está en la lista de países habilitados para coexistencia de Meta.

## 6. Números bolivianos (+591), soporte en español/LatAm, dificultad de onboarding, programas de partners/revendedores

### Takeaway
Bolivia está dentro de la zona de tarifas "Resto de LatAm" de Meta, así que la Cloud API la cubre. No encontré confirmación por proveedor de números +591. En programas para agencias: **Kapso Platform (USD 299, white-label, 50 números)**, **360dialog Partner Platform (desde €250/mes + €49 por canal)**, **YCloud** (Solution/Affiliate Partner con reparto de ingresos, sin costo de entrada) y **Gupshup** (portal de partners solo WhatsApp).

### Cited Findings
- Bolivia aparece en la lista de países con tarifa "Rest of Latin America" — [srileo](https://srileo.com/tools/whatsapp-api-pricing-calculator/rest-of-latin-america/).
- Kapso Free da un número digital de EE. UU. (sandbox); un segundo número requiere Pro — [Konektor](https://konektor.id/en/docs/partner/kapso). Platform: setup links white-label vía API (`POST /platform/v1/customers`, `POST /platform/v1/customers/:id/setup_links`), y el cliente completa el embedded signup — [Kapso docs](https://docs.kapso.ai/docs/platform/setup-links/create-and-configure); [aiagentskills](https://aiagentskills.net/skill/gokapso-agent-skills-integrate-whatsapp).
- 360dialog Partner Platform: desde €250/mes más €49 por canal regular (dato al 4-nov-2026) — [búsqueda que cita 360dialog/terceros](https://spun.lat/alternatives/360dialog/).
- YCloud: tres modelos de partner (Technology Development, Solution, Affiliate). Los Solution Partners revenden, dan posventa y comparten ganancias; los Affiliates cobran comisión sobre suscripciones; unirse no cuesta nada; los partners tecnológicos asumen el costo de sesiones WhatsApp de sus clientes — [YCloud Partner docs](https://docs.ycloud.com/en/partner-center/overview). No encontré % de comisión ni sub-cuentas white-label.
- Gupshup: portal de partners para ISVs (solo WhatsApp) y wallet prepaga en USD; disponible en EE. UU., Brasil y México — [Gupshup partner docs](https://partner-docs.gupshup.io/docs/introduction); [pingmyusers](https://pingmyusers.com/providers/gupshup). Para hacer onboarding de coexistencia, Meta exige que quien lo haga sea Solution Partner o Tech Provider, con Embedded Signup y webhook — [dualhook](https://dualhook.com/whatsapp-coexistence-for-developers).
- Twilio tiene blog/docs en español (p. ej. "Twilio Flex y API de WhatsApp en minutos") — [Twilio blog ES](https://www.twilio.com/blog/twilio-flex-y-api-de-whatsapp-en-minutos).
- Trustpilot sugiere que los usuarios del Free de YCloud reciben soporte limitado — [Trustpilot YCloud](https://www.trustpilot.com/review/www.ycloud.com).

### Inferences
- Dificultad para un principiante (juicio propio a partir de lo anterior): Kapso y YCloud son los más fáciles (embedded signup, builder, inbox). Gupshup autoservicio es intermedio (barato, pero hay que programar). Twilio y 360dialog son los más técnicos: webhooks, servidor propio, y Twilio sin coexistencia.

### Gaps
- Sin confirmación explícita por proveedor de soporte a números +591 ni de soporte en español (más allá de documentación de Twilio en español).
- Márgenes y comisiones concretas de los programas de partners de YCloud, Gupshup y 360dialog no publicados.

## 7. Kapso en detalle: agotamiento de los 2.000 mensajes Free, precio de Pro, tarifas Meta al costo

### Takeaway
Free = 2.000 mensajes/mes (contando entrantes y salientes). No encontré documentación oficial de qué pasa al agotarlos (si se pausan los workflows o se bloquea el envío). Pro = USD 25/mes con 100k mensajes y excedente de USD 0.002/mensaje. Las tarifas de Meta se cobran aparte, sin markup declarado.

### Cited Findings
- Límites de Free y Pro, y excedente de Pro de USD 0.002/mensaje — [Kapso blog](https://kapso.com/blog/whatsapp-api-pricing-2026); [Kapso pricing](https://kapso.com/pricing).
- Un comparativo de terceros dice que Kapso cobra por mensaje al pasar el cupo del plan — [Whatsable vs Kapso](https://whatsable.app/compare/whatsable-vs-kapso). No hay declaración oficial sobre la pausa de workflows.
- Meta: 1.000 mensajes de servicio entregados gratis por número al mes desde el 1-oct-2026; las plantillas las cobra Meta aparte — [Kapso docs](https://docs.kapso.ai/docs/whatsapp/pricing-faq).

### Inferences
- Con 5–10k mensajes/mes, el Free (2.000) se acaba en unos 6–12 días. Pro (USD 25) cubre el volumen con amplio margen (100k).

### Gaps
- Comportamiento exacto al agotar el Free (¿bloqueo, pausa, cobro?) no confirmado. Hay que leer kapso.com/pricing o docs.kapso.ai cuando se permita el acceso a esos hosts, o preguntar a soporte.
