# Opciones propias de Meta y opciones no oficiales de WhatsApp para una tienda pequeña en Bolivia (noviembre de 2026)

> **Nota sobre las fuentes:** este entorno bloqueó WebFetch para casi todos los dominios, incluido developers.facebook.com. Por eso todos los datos salen de resúmenes de búsqueda web de 2026. Las URL de Meta aparecen en los resultados de búsqueda, pero no pude abrir las páginas para leerlas completas. La mayoría de las cifras vienen de blogs de BSPs o de agregadores, y donde las fuentes no coinciden lo indico. Antes de cerrar decisiones de precio conviene revisar la tarifa oficial de Meta (archivo de la rate card en developers.facebook.com).

## (a) Tarifas por mensaje de Meta para destinatarios bolivianos (+591)

### Takeaway
Bolivia sigue dentro de la región "Rest of Latin America". Con la tarifa vigente desde el 1 oct 2026, marketing cuesta unos **USD 0,0740** por mensaje y utility, authentication y service cuestan **USD 0,0113** cada uno. Los mensajes de servicio (sin plantilla) se cobran desde el 1 oct 2026, con **1.000 gratis por número al mes**. Las plantillas utility que se envían dentro de la ventana de 24 h también vuelven a cobrarse. El dato de Kapso (utility a Bolivia ≈ USD 0,0113) coincide exactamente con esta tarifa.

### Cited Findings
- Rest of Latin America (tarifa del 1 oct 2026): marketing USD 0,0740, utility USD 0,0113, authentication USD 0,0113, y service igual a utility (0,0113). — [richautomate](https://richautomate.in/blog/whatsapp-api-pricing-by-country-2026); [formbeep (nov 2026)](https://formbeep.com/whatsapp-api-pricing/); [whatsapppilot](https://whatsapppilot.esafqa.com/blog/whatsapp-business-api-pricing-explained); [WhatSetter](https://www.whatsetter.com/tools/whatsapp-api-pricing-calculator), que da las mismas cifras ya en la tarifa del 1 jul 2026.
- La región incluye explícitamente a Bolivia, además de Uruguay, Paraguay, Ecuador, Venezuela, Centroamérica y el Caribe. El precio depende del código de país del destinatario. — [formbeep](https://formbeep.com/whatsapp-api-pricing/); [contactship (LATAM oct 2026)](https://contactship.ai/en/blog/whatsapp-business-api-pricing-latin-america-2026)
- Hay una fuente discrepante: Gallabox da 0,0851 / 0,0130 / 0,0130 / 0,0130 para Rest of LatAm, sin fecha clara de la tarifa. Probablemente está desactualizada o incluye margen. — [Gallabox](https://docs.gallabox.com/pricing-and-billing/whatsapp-pricing/rate-card)
- Rest of LatAm no tiene una tarifa aparte de "authentication-international". — [voltade (vía búsqueda)](https://voltade.com/resources/guides/whatsapp/whatsapp-business-api-pricing)
- Desde el 1 oct 2026 la tarifa pasa de 32 a 47 mercados, porque 15 países salen de la tarifa regional y reciben tarifa propia. Bolivia sigue en "Rest of LatAm" según las tablas de oct–nov 2026. — [voltade oct 2026](https://voltade.com/learn/whatsapp/whatsapp-api-pricing-changes-october-2026); [formbeep](https://formbeep.com/whatsapp-api-pricing/)
- Referencias de otros países (oct 2026): Brasil 0,0625 / 0,0068; Argentina 0,0618 / 0,0260; Chile 0,0889 / 0,0200; Colombia 0,0125 / 0,0008; México 0,0305 / 0,0085. Visito afirma que el marketing en México es 0,0397, lo que contradice al resto. — [formbeep](https://formbeep.com/whatsapp-api-pricing/); [Visito](https://www.visitoai.com/blog/whatsapp-business-api-pricing)
- **Servicio facturable:** desde el 1 oct 2026 los mensajes sin plantilla (respuestas dentro de la ventana de 24 h) se cobran por mensaje entregado, al mismo precio que utility y authentication del mercado, sin tramos de volumen. Antes eran gratis (desde nov 2024). — [Alibaba Cloud](https://www.alibabacloud.com/help/en/chatapp/announcement-regarding-changes-to-whatsapp-service-messaging-charges-effective-october-1-2026); [Twilio](https://support.twilio.com/hc/en-us/articles/53100480177819-Notice-Changes-to-WhatsApp-s-Pricing-October-2026); [Courier](https://www.courier.com/blog/whatsapp-pricing-changes-october-2026); página de Meta [non-template pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/) (no pude abrirla)
- **Franquicia gratuita:** 1.000 mensajes de servicio entregados por número de teléfono al mes. Se cobra a partir del 1.001 y lo no usado no se acumula. Wati la expresa por WABA en vez de por número, así que hay una pequeña inconsistencia. Las entidades gubernamentales y sin fines de lucro que califiquen quedan exentas. — [SendPulse](https://sendpulse.com/blog/whatsapp-service-message-pricing); [Kommo](https://support.kommo.com/docs/updated-pricing-rules-for-whatsapp-business.md); [Wati](https://support.wati.io/en/articles/16954666-whatsapp-business-platform-api-pricing-changes-service-messages-and-click-to-message-ads)
- **Utility dentro de la ventana:** desde el 1 oct 2026 vuelve a cobrarse; entre el 1 jul 2025 y el 30 sep 2026 era gratis. No consume la franquicia de 1.000 mensajes de servicio. — [ManyChat](https://manychat.com/blog/whatsapp-pricing-changes/); [Kommo](https://support.kommo.com/docs/updated-pricing-rules-for-whatsapp-business.md); [YCloud](https://www.ycloud.com/blog/whatsapp-api-message-pricing-update-effective-october-1-2026)
- **Ventana gratuita de anuncios Click-to-WhatsApp (free entry point):** las fuentes no coinciden.
  - Alibaba Cloud y el changelog de Gupshup dicen que la ventana de 72 h sigue sin cambios. — [Alibaba Cloud](https://www.alibabacloud.com/help/en/chatapp/announcement-regarding-changes-to-whatsapp-service-messaging-charges-effective-october-1-2026); [Gupshup oct 2026](https://partner-docs.gupshup.io/changelog/october-2026)
  - Otras fuentes afirman que desde el 21 sep 2026 las conversaciones iniciadas por anuncios Click-to-Message tienen una ventana gratuita de **7 días**, mientras que el botón de WhatsApp de una página de Facebook se queda en 72 h. Gupshup menciona una extensión a 7 días "que varía según el negocio". — [respond.io](https://respond.io/blog/whatsapp-pricing-change-2026); [Wati](https://support.wati.io/en/articles/16954666-whatsapp-business-platform-api-pricing-changes-service-messages-and-click-to-message-ads); [SleekFlow 72h](https://help.sleekflow.io/en_US/whatsapp/understanding-click-to-whatsapp-ads-ctwa-and-the-72-hour-free-window)
- El uso de Meta Business Agent se factura aparte, por tokens, y la ventana gratuita de anuncios no lo cubre. — [resumen de búsqueda sobre respond.io/AiSensy](https://m.aisensy.com/blog/whatsapp-service-message-pricing-update/)

### Inferences
- Para una tienda pequeña, la mayor parte del tráfico son respuestas a clientes. Con menos de 1.000 respuestas al mes por número, el costo es cero. Por encima, cada respuesta cuesta unos USD 0,0113, es decir 1.000 respuestas extra ≈ USD 11,30. Las campañas de marketing son lo caro: unos USD 74 por cada 1.000 envíos.
- Mientras la ventana gratuita del anuncio esté abierta, responder a un lead que llega por anuncio Click-to-WhatsApp sale gratis, incluidas las plantillas, según el modelo de "free entry point". Hay que confirmar si la ventana es de 72 h o de 7 días para la cuenta concreta.
- Según la tarifa de Meta, 0,0113 es el costo puro. Si Kapso registró exactamente ese monto, no estaría cobrando margen sobre el mensaje.

### Gaps
- No pude abrir la tarifa oficial de Meta (CSV/PDF), por lo que todas las cifras vienen de agregadores que coinciden entre sí.
- No está confirmado si la ventana CTWA es de 72 h o de 7 días desde sep/oct 2026.
- No queda del todo claro si la franquicia de 1.000 es por número o por WABA (la mayoría dice por número).

## (b) Usar la Cloud API de Meta directamente, sin BSP

### Takeaway
Con la Cloud API directa solo se pagan las tarifas de Meta por mensaje, sin cuota mensual. Hace falta una cartera de Meta Business, una app de desarrollador, un token de usuario de sistema, un servidor de webhooks propio y un método de pago. La verificación del negocio es opcional al principio, pero sin ella el límite es de unos 250 destinatarios únicos cada 24 h en conversaciones iniciadas por el negocio. Un número puede migrarse de un BSP a otra WABA conservando su nombre visible, su calificación de calidad y sus plantillas; el historial de chats no se migra. La coexistencia con la app WhatsApp Business se activa con un onboarding específico (Embedded Signup).

### Cited Findings
- Cualquier empresa con una cartera de Meta Business puede crear una app, registrar un número y llamar a la API directamente. El BSP es opcional. — [socialhook](https://socialhook.io/en/blog/whatsapp-business-api-without-bsp); [omago](https://www.omago.ai/blog/whatsapp-cloud-api-vs-bsp); [cleomitra](https://www.cleomitra.com/blog/whatsapp-cloud-api-coexistence-no-bsp-markup-explained)
- Requisitos y pasos, según una guía de configuración: tokens (usuario de sistema), webhooks y límites. — [theautomate.ai](https://theautomate.ai/blog/whatsapp-cloud-api/); [instantdm](https://instantdm.com/blog/how-to-get-whatsapp-api)
- **Límites de mensajería:** desde el 7 oct 2025 se calculan a nivel de cartera de negocio y los comparten todos sus números. El campo `messaging_limit_tier` del número quedó obsoleto. — [Meta Messaging Limits](https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits); [Meta upcoming changes](https://developers.facebook.com/documentation/business-messaging/whatsapp/upcoming-messaging-limits-changes/)
- Un negocio sin verificar empieza en 250 destinatarios únicos cada 24 h móviles fuera de la ventana de atención. La verificación sube el límite a 2.000 de inmediato. — [chatarmin](https://chatarmin.com/en/blog/whats-app-messaging-limits); [AiSensy](https://m.aisensy.com/blog/whatsapp-message-limits-guide/)
- Hay una contradicción sobre los niveles: una fuente dice que Meta elimina los niveles de 2K y 10K desde el T1 2026 y los reemplaza por "business portfolio pacing" y un escalado automático; otras siguen mostrando 2K como nivel vigente. — [Webex Connect changelog](https://help.webexconnect.io/changelog/whatsapp-supports-business-portfolio-pacing-relaxing-messaging-limit-tiers-and-text-truncation-on-marketing-messages); [unipile](https://www.unipile.com/whatsapp-api-a-complete-guide-to-integration/)
- El throughput por defecto es de 80 mensajes/s por número. Un número en coexistencia tiene un tope fijo de 20 mensajes/s. — [unipile](https://www.unipile.com/whatsapp-api-a-complete-guide-to-integration/); [360dialog](https://docs.360dialog.com/partner/waba-management/whatsapp-coexistence)
- **Migración de número:** solo los Solution Partners y los negocios integrados directamente pueden migrar un número entre WABAs. El número conserva su nombre visible, su calidad, sus límites, su estado OBA y sus plantillas aprobadas. El historial de chats no se migra. La vía recomendada es Embedded Signup. Los números que se usan en la app Business no pueden migrarse por este proceso. — [Meta: migrar entre Solution Partners](https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/support/migrating-phone-numbers-among-solution-partners-via-embedded-signup); [Meta: programático](https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/support/migrating-phone-numbers-among-solution-partners-programmatically)
- Meta está separando las WABAs en un modelo nuevo (cuentas de número por un lado, y de plantillas y facturación por otro). Con el modelo nuevo no se migra por Embedded Signup; en su lugar se puede añadir un partner sin mover el número. — [Meta account model evolution](https://developers.facebook.com/documentation/business-messaging/whatsapp/account-model-evolution/)
- **Coexistencia:** requiere la app WhatsApp Business versión 2.24.17 o superior y, según Wati, al menos 7 días de actividad del número. Incluye las siguientes condiciones:
  - Los mensajes enviados desde la app siguen siendo gratis; los enviados por la API pagan la tarifa de la API.
  - Sincroniza hasta 180 días de historial (los medios, solo unas 2 semanas), pero la sincronización debe iniciarse dentro de las 24 h siguientes al onboarding.
  - Los grupos no se sincronizan.
  - No se puede obtener el OBA (insignia azul), aunque sí Meta Verified.
  - Desinstalar la app desconecta la cuenta.
  — [Meta onboarding business app users](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users); [Wati](https://support.wati.io/en/articles/11822402-introducing-whatsapp-coexistence); [EngageLab](https://www.engagelab.com/docs/whatsapp/quick-access/whatsapp-business-app-coexistence); [Gupshup](https://partner-docs.gupshup.io/docs/co-existence-closed-beta-phase); [360dialog](https://docs.360dialog.com/partner/waba-management/whatsapp-coexistence)
- Un blog de proveedor afirma que la coexistencia funciona con la Cloud API directa. Para usar un número de la app en la Cloud API sin coexistencia, hay que borrar la cuenta de la app u onboardear con un proveedor que soporte números de la app. — [cleomitra](https://www.cleomitra.com/blog/whatsapp-cloud-api-coexistence-no-bsp-markup-explained); [Meta migrate existing number](https://developers.facebook.com/docs/whatsapp/cloud-api/get-started/migrate-existing-whatsapp-number-to-a-business-account/)
- Desde el 15 ene 2026 la política de Meta prohíbe los chatbots de IA de propósito general en la API. Sí se permiten los bots con propósito de negocio, como atención o ventas. — [zylos](https://zylos.ai/research/2026-01-26-whatsapp-api-automation/); [Meta AI providers](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers)

### Inferences
- Sin BSP, el costo fijo es USD 0 de plataforma más el hosting del webhook (un VPS pequeño o algo serverless). El costo real es el tiempo de desarrollo y mantenimiento: tokens, webhooks y alta de plantillas.
- Ni siquiera hace falta verificar el negocio para la atención entrante: las respuestas dentro de la ventana no consumen el límite de 250.
- Para que la coexistencia funcione de forma directa (sin Tech Provider), probablemente haga falta usar el flujo de Embedded Signup de la propia app; conviene comprobarlo en la documentación de Meta.

### Gaps
- No confirmé en una fuente primaria que la Cloud API no tenga ninguna cuota de plataforma (todas las fuentes secundarias lo dan por hecho).
- No encontré los pasos concretos para que un negocio salga de un BSP como Kapso hacia su propia app, ni si un desarrollador directo puede usar el onboarding de coexistencia sin registrarse como Tech Provider.
- Queda sin resolver qué niveles de límite siguen vigentes en 2026.

## (c) Meta Business AI / Meta Business Agent

### Takeaway
Hay dos productos con el mismo nombre:
1. **El de la app WhatsApp Business** (pestaña Herramientas, sin código). Pensado para pymes, con una franquicia gratuita y después una suscripción Meta One, de tamaño y precio no publicados con claridad.
2. **El de la plataforma API** (Cloud API, activado desde WhatsApp Manager o por API). Se cobra a **USD 2 por millón de tokens** desde el 1 ago 2026, lo que equivale a unos USD 0,04–0,05 por respuesta.

Tras años de pilotos (India, México), el producto se lanzó a nivel global en junio de 2026. Business AI se anunció para unos 15–17 países de LatAm en feb 2026. No encontré confirmación explícita de que esté disponible en Bolivia.

### Cited Findings
- El 3 jun 2026 Meta lanzó a nivel global Meta Business Agent en WhatsApp, tras casi dos años de pruebas en India y México. Responde preguntas, recomienda productos, agenda citas, califica leads y deriva a un humano. — [TechCrunch](https://techcrunch.com/2026/06/03/metas-ai-agent-for-whatsapp-business-is-now-available-globally/); [Milenio](https://www.milenio.com/tecnologia/que-es-meta-business-agent-whatsapp-ia-atiende-clientes-24-horas); [Informador](https://www.informador.mx/tecnologia/whatsapp-business-meta-lanza-nuevos-agentes-de-ia-20260617-0211.html)
- Las fechas no coinciden: Comercio Electrónico sitúa el lanzamiento el 1 jul 2026. — [comercioelectronico.lat](https://comercioelectronico.lat/noticias/meta-cobros-whatsapp-business-2026-tiendas-latam/)
- Chattigo dice que en feb 2026 Business AI se lanzó en Argentina y otros 16 países de LatAm; Scala habla de 17 países, entre ellos México, Colombia y Chile. Ninguna lista a Bolivia. — [Chattigo](https://chattigo.com/en/blog/whatsapp-business-ai-que-es-como-funciona-y-que-significa-para-empresas-en-latam/); [Scala](https://scala-technologies.com/blog/como-automatizar-whatsapp-ia-2026-guia-latam)
- Un artículo orientado a Bolivia describe la herramienta pero no confirma que esté activa en el país. — [Bemorex](https://bemorex.com/blog/whatsapp-business-ai-vender-mas-asistente-meta/)
- **Dos productos:** el de la API, sobre números de la Cloud API, se cobra a USD 2/1M tokens con facturación directa de Meta (línea de crédito mensual) desde el 1 ago 2026. El de la app, en la pestaña Herramientas de la app Business, está pensado para pymes y tiene una franquicia gratuita seguida de una suscripción Meta One. — [360dialog guía MBA](https://360dialog.com/blog/meta-business-agent-complete-guide-whatsapp-api/)
- La tarifa global de USD 2,00 por millón de tokens y los 20.000–25.000 tokens por mensaje (≈ 4–5 centavos) figuran en la documentación de Meta. — [Meta non-template / MBA pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/); [Wati token pricing](https://www.wati.io/en/blog/meta-whatsapp-ai-token-pricing/)
- La prueba gratuita del 1 al 31 jul 2026 ya terminó. — [SleekFlow MBA pricing](https://sleekflow.io/blog/meta-business-agent-pricing-changes)
- Para la app se habla de incluir el agente en planes de WhatsApp Business Premium / Meta One, desde unos USD 14,99/mes hasta USD 499, sin una franquicia publicada. Dapta y AI Chat Daily dicen que "por ahora es gratis para negocios". — [SleekFlow Meta One](https://sleekflow.io/blog/meta-one-for-business); [Dapta](https://dapta.ai/blog-posts/ai-news-meta-business-agent/); [AI Chat Daily](https://www.aichatdaily.com/ai-business/meta-rolls-out-business-agent-globally-whatsapp-instagram); [WhatsApp Meta One](https://whatsappbusiness.com/resources/resource-library/prepare-business-growth-meta-one-subscription-whatsapp/)
- **Configuración (API):** la pestaña Meta Business Agent aparece en WhatsApp Manager solo si hay al menos un número elegible. Después se aceptan los términos y se llama a los endpoints de onboarding y de settings. Con números de un BSP hay que aceptar dos términos. — [Meta get started](https://developers.facebook.com/documentation/meta-business-agent/get-started); [360dialog](https://360dialog.com/blog/?p=1433)
- **Funciones:**
  - Rastreo del sitio web en segundo plano, con estado y número de páginas. Puede terminar en "completed_no_data", y en ese caso conviene dar páginas más específicas o FAQs.
  - Derivación automática a un humano por baja confianza o porque el cliente lo pide. Esos disparadores no se configuran, pero el mensaje de derivación sí. El historial no siempre se traspasa.
  - Modo de pruebas.
  — [Meta capabilities](https://developers.facebook.com/documentation/meta-business-agent/capabilities); [ChatMaxima](https://chatmaxima.com/blog/how-to-set-up-meta-business-agent-whatsapp/); [360dialog limitations](https://docs.360dialog.com/docs/mba/meta-business-agent/known-limitations)
- Advertencia: Meta puede rastrear e indexar las URL de productos que se le den. El despliegue es "gated" y los planes de pago están "por definir". — [DEV Community](https://dev.to/creeta/meta-business-ai-went-global-gated-rollout-paid-plans-tbd-16j0)

### Inferences
- Para una tienda pequeña, la vía más barata sería la versión de la app Business, si aparece en la pestaña Herramientas para un número boliviano. La versión API costaría unos USD 0,04–0,05 por respuesta de IA, entre 4 y 5 veces el costo de un mensaje de servicio, aunque el mensaje queda incluido en ese precio.
- No hace falta un BSP: la versión API se activa desde WhatsApp Manager con un número de la Cloud API directa, y la versión app no necesita API.

### Gaps
- No pude confirmar la disponibilidad en Bolivia ni que funcione en español allí (los pilotos en español fueron en México).
- No encontré el tamaño de la franquicia gratuita de la app ni qué plan Meta One la incluye.
- Las fechas de lanzamiento no coinciden (feb, jun o jul 2026).

## (d) App WhatsApp Business (gratuita)

### Takeaway
La app es gratis y no cobra por mensaje: los mensajes enviados desde la app no pagan tarifas, ni siquiera en coexistencia. Incluye mensaje de bienvenida, mensaje de ausencia, respuestas rápidas, catálogo y etiquetas. Meta Verified y Meta One son opcionales y de pago. La IA (Business AI) llega como función de la pestaña Herramientas, con una disponibilidad que varía según el país.

### Cited Findings
- La app es gratis, con funciones de pago opcionales. Para los chats básicos no hay límite de mensajes ni cobro. — [WhatsApp blog](https://blog.whatsapp.com/introducing-the-whats-app-business-app); [Mailchimp](https://mailchimp.com/resources/whatsapp-business/)
- Las funciones gratuitas incluyen catálogo, respuestas rápidas, mensajes de bienvenida y de ausencia, y respuestas automáticas. — [Mailchimp](https://mailchimp.com/resources/whatsapp-business/); [App Store](https://apps.apple.com/app/id1386412985)
- Solo puede haber un mensaje de bienvenida activo, de texto estático, sin variantes por idioma ni por horario. — [Qiscus](https://www.qiscus.com/en/blog/whatsapp-business-features/)
- Meta Verified para negocios es una compra dentro de la app: USD 49,99 en el listado de 2026 frente a USD 22,99 en el de 2025. El precio varía según el país. — [App Store](https://apps.apple.com/app/id1386412985)
- En coexistencia, los mensajes enviados desde la app siguen siendo gratis. — [Meta onboarding](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users); [Wati](https://www.wati.io/en/blog/use-whatsapp-business-app-and-api-together/)
- Algunas funciones se despliegan de forma gradual y pueden no estar disponibles en todas las regiones. — [TechRepublic nov 2026](https://www.techrepublic.com/article/news-whatsapp-cheat-sheet/)

### Inferences
- Para una tienda con poco volumen, la app gratuita más los mensajes automáticos básicos cuesta USD 0. Su límite es que no ofrece una API ni bots reales (salvo Business AI, si está disponible).

### Gaps
- No encontré fuentes de 2026 sobre el límite de dispositivos vinculados. Según mi conocimiento previo, que no verifiqué, la app Business permite unos 4 dispositivos vinculados más el teléfono.
- Tampoco encontré fuentes de 2026 sobre las etiquetas ni sobre funciones "FAQ" con IA en la app para Bolivia.

## (e) APIs no oficiales basadas en WhatsApp Web (Evolution API, Whapi.Cloud, Baileys, WPPConnect)

### Takeaway
Estas herramientas emulan WhatsApp Web (Baileys o WPPConnect) y violan los términos de WhatsApp. El riesgo de que bloqueen el número es real, aunque las cifras publicadas son poco confiables. El costo es bajo: Evolution API, Baileys y WPPConnect son open source (solo pagas el servidor) y Whapi.Cloud cuesta unos USD 29–35 por número al mes. No hay tarifas de Meta por mensaje.

### Cited Findings
- Whapi.Cloud cuesta USD 35/mes por canal, o USD 29/mes con pago anual. Hay descuentos: USD 30 por canal entre 6 y 20 canales, y USD 25 entre 21 y 50. El sandbox gratuito permite 5 conversaciones al mes, 150 mensajes al día y 1.000 solicitudes. Hay una prueba de unos 5 días. — [Whapi.Cloud pricing](https://support.whapi.cloud/help-desk/getting-started/pricing); [Wapio vs Whapi](https://www.wapio.io/vs/whapi); [unlimitedmessaging](https://unlimitedmessaging.app/articles/free-whatsapp-api)
- No hay que confundirlo con usewhapi.com, una app de Shopify distinta. — [usewhapi](https://usewhapi.com/pricing/)
- Instalar Evolution API (open source) no es ilegal; el riesgo viene de la conexión vía Baileys/WhatsApp Web. Evolution API también puede funcionar sobre la Cloud API oficial. — [pasqualepillitteri](https://pasqualepillitteri.it/en/news/12969/integrate-whatsapp-evolution-api-vs-cloud-api); [runxbuild](https://www.runxbuild.com/blog/evolution-api/)
- El Help Center de WhatsApp advierte que usar clientes no oficiales puede llevar a un bloqueo temporal que puede volverse permanente. Hay un caso reportado de bloqueo de 24 h tras envíos rápidos. — [wasender.dev](https://wasender.dev/guides/whatsapp-api-ban-risk)
- Desencadenantes que se citan: envíos a velocidad de máquina, puertos de Evolution API expuestos y muchas cuentas en el mismo servidor, que pueden causar bloqueos en lote. — [pipes.bot](https://www.pipes.bot/blog/evolution-api-vs-waha-vs-baileys-whatsapp-ban-risk); [pipes.bot Baileys](https://www.pipes.bot/blog/baileys-vs-whatsapp-cloud-api-ban)
- Algunos blogs estiman la detección en 2–8 semanas, sin datos medidos. La cifra de "68% bloqueados en 12 meses" sale de una encuesta de Kraya.ai a más de 600 pymes indias, con metodología no verificable y de un proveedor interesado. — [kraya-ai](https://blog.kraya-ai.com/whatsapp-automation-ban-risk); [adviseai](https://www.adviseai.in/blog/whatsapp-automation-ban-risk)
- La prohibición de chatbots generales en la API (ene 2026) empuja a algunos proyectos hacia Baileys pese al riesgo. — [zylos](https://zylos.ai/research/2026-01-26-whatsapp-api-automation/)

### Inferences
- Para una tienda cuyo número es su canal principal de ventas, perder el número (con sus contactos e historial) es un riesgo de negocio serio. El riesgo baja si el uso se limita a responder a clientes que escriben primero, a velocidad humana, sin difusiones masivas, pero no desaparece.
- La mayoría de las fuentes sobre el riesgo de bloqueo vende la alternativa oficial, así que es probable que exageren.

### Gaps
- No encontré datos independientes de tasas de bloqueo, ni sobre WPPConnect específicamente.
- Tampoco encontré precios de hosting gestionado de Evolution API.
