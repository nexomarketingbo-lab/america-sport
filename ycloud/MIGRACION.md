# Migración de America Sport de Kapso a YCloud

Número: **+591 57358527** (America Sport) · Hoy conectado a Kapso en **coexistencia** con la app WhatsApp Business.
Fuente: documentación oficial de YCloud (docs.ycloud.com y ycloud.com/pricing, consultadas el 28-nov-2026).

## Qué se confirmó en YCloud

| Punto | Dato oficial |
|---|---|
| Plan **Free** | **USD 0/mes**: 1 miembro, 2 canales, contactos ilimitados, 500K créditos de IA. Sin tarjeta. No permite comprar add-ons. |
| Plan Growth | USD 39/mes (pago anual, USD 468) — más miembros/canales, soporte humano. |
| Tarifas de Meta | **Sin markup**: YCloud cobra lo que publica Meta. Primeros 1.000 mensajes de servicio por número al mes gratis. |
| Pago | Saldo prepago (wallet): *Settings → Billing → Recharge*. Mínimo de recarga según la moneda (se ve en pantalla). |
| Bot sin código | **Rule-based Agent**: palabras clave (exacta o "contiene"), mensaje de bienvenida (texto, multimedia o botones/listas), flujos visuales, **Agent Takeover** (pasar a humano), respuesta por defecto cuando no entiende (puede pasar a humano con un mensaje). |
| Coexistencia | Soportada. Lo que se envía desde la app sigue gratis. Velocidad fija 5 mensajes/seg. Requiere app WhatsApp Business 2.24.17 o superior. |

**Por confirmar al entrar a YCloud:** que el Rule-based Agent esté incluido en el plan Free (la página de precios no lo detalla).

## ⚠️ Antes de empezar (importante)

1. **Elige un horario tranquilo** (de noche) y, si puedes, **pausa el anuncio** de Meta durante la migración: mientras se hace, **el bot no responde** (la conexión API queda cortada hasta terminar el registro en YCloud).
2. **Respalda los chats** del teléfono de la tienda: app WhatsApp Business → *Ajustes → Chats → Copia de seguridad → Guardar*. No sigas si la copia no terminó.
3. Ten a mano **el teléfono con el número +591 57358527** (para el código de 6 dígitos o escanear un QR).
4. **Verificación del negocio:** el *nombre del negocio* que pongas debe ser **exactamente el nombre legal** de los documentos de la tienda, y la web **americasportbolivia.com** debe estar online. Si no coinciden, Meta puede desactivar la cuenta después.
5. **Avísame antes de empezar**: apago el bot en Kapso para que no choque con YCloud.

## Pasos de la migración

### Paso 0 — Crear la cuenta de YCloud
1. Entra a **ycloud.com** → *Free Trial / Get started for free* y crea la cuenta (puedes usar `nexo.marketing.bo+ycloud@gmail.com`).
2. Elige el plan **Free**.

### Paso 1 — Desconectar el número de Kapso
En el teléfono de la tienda, app **WhatsApp Business**:
*Ajustes → Cuenta → Business Platform → Desconectar cuenta* (debe aparecer el nombre "Kapso").

### Paso 2 — Pasar el número a WhatsApp normal y volver a WhatsApp Business
(Es lo que pide YCloud para limpiar la conexión anterior.)
1. Abre **WhatsApp Messenger** (el normal), inicia sesión con **+591 57358527** y acepta **transferir el historial**.
2. Abre de nuevo **WhatsApp Business**, ingresa el mismo número, elige **Transferir chats** y configura el **perfil de empresa**.

### Paso 3 — Conectar el número a YCloud (coexistencia)
1. En YCloud: **WhatsApp accounts → + Create Channel → WhatsApp Business APP Coexistence → Get started → I'm ready to start**.
2. Elige **Connect with Facebook** (recomendado, queda en tu portafolio de Meta) o **Connect by QR code** (más rápido).
3. Ingresa el número **+591 57358527**.
4. En el teléfono, abre WhatsApp Business y **escanea el QR** que muestra YCloud.
5. Cuando pregunte, **sincroniza el historial** (hasta 6 meses).
6. **No cierres la ventana** con la X: espera a que termine y presiona *Finish* si aparece.

### Paso 4 — Cargar saldo
*Settings → Billing → Recharge* → recarga el mínimo (o USD 5–10). Sirve para los mensajes que cobra Meta.

### Paso 5 — Probar
Desde otro celular escribe "Hola" al +591 57358527 y revisa que el mensaje aparezca en **YCloud → Inbox** y en la app del teléfono.

## Configurar el bot en YCloud (Rule-based Agent)

*AI Agent → AI Agent → Create Agent → Rule-based Agent* → nombre "Asistente America Sport".

### Perfil
- **Cuando no entiende:** *Transfer the conversation to a human agent*, con el mensaje:
  > ¡Gracias por escribirnos! 🙌 Enseguida un asesor de America Sport se comunicará contigo. Atendemos de lunes a sábado de 9:00 a 20:00 y domingos de 10:00 a 14:00.
- **Cerrar conversación sin respuesta:** 120 minutos (o el máximo que permita).
- **Mensaje de bienvenida** (botones o lista si lo permite):
  > ¡Hola! 👋 Bienvenido a *America Sport*. ¿Qué estás buscando hoy?
  > 🛒 Catálogo completo: https://americasportbolivia.com
  > Elige una opción o escríbenos tu consulta y un asesor te atiende.

### Flujos (trigger "Containing" = si el mensaje contiene alguna palabra)
Ver los textos exactos en `ycloud/flujos.md`.

| Flujo | Palabras clave | Acción |
|---|---|---|
| Ubicación | ubicación, ubicacion, dirección, direccion, donde están, mapa, local, horario, abren, domingo | Enviar dirección + mapa + horarios |
| Catálogo | catálogo, catalogo, página, pagina, web, link, precio, cuánto, cuanto, tallas, modelos | Enviar catálogo con secciones |
| Ofertas | oferta, ofertas, descuento, black friday, promo, rebaja, "ofertas disponibles" | Enviar ofertas + zapatillas/poleras/balones |
| Calzado | zapatilla, zapatillas, tenis, chutera, chuteras, sandalia, crocs, chinela, zapato | Enviar calzado (hombre/mujer/niños) |
| Ropa | polera, poleras, short, buzo, calza, chamarra, conjunto, pantalón | Enviar ropa |
| Balones | pelota, pelotas, balón, balon | Enviar balones |
| Accesorios | mochila, gorra, guantes, canilleras, rodilleras, bolso | Enviar accesorios |
| Cambios | cambio, cambiar, devolución, devolucion, garantía | Enviar política de cambios |
| Envíos | envío, envio, envían, delivery, provincia, Cochabamba, La Paz | Enviar "Sí hacemos envíos…" → **Agent Takeover** |
| Asesor | asesor, persona, humano, reclamo, vendedor | **Agent Takeover** |
| Menú | menú, menu, opciones | Reenviar el menú |

**Lo que no coincide con nada → pasa a humano** (configurado en el perfil). Así se mantiene la regla fija: *lo que el bot no sepa, va al personal*.

### Aviso al encargado (+591 75389125)
En YCloud el pase a humano **asigna la conversación** en el Inbox (*Agent Takeover → asignar a un agente*). El encargado se entera por:
- **YCloud Inbox** (web/app) con su usuario. El plan Free tiene **1 miembro**: lo usa quien atiende (o pasar a Growth para más).
- **La app WhatsApp Business del teléfono de la tienda** (coexistencia: todos los chats aparecen ahí).
El aviso por plantilla al +591 75389125 que había en Kapso **no viene incluido**: se puede rehacer más adelante con una plantilla nueva y la API de YCloud.

## Qué se pierde / cambia respecto de Kapso
- La **plantilla** `aviso_encargado_pedido` (y `aviso_modelo_no_encontrado`) pueden no pasar si la coexistencia crea una cuenta nueva: hay que volver a crearlas en YCloud si se quieren.
- El **recordatorio a las 2 h** no existe igual en el Rule-based Agent (se podría hacer con *Journey*).
- El historial de la bandeja de Kapso no pasa a YCloud (el de la app del teléfono sí se mantiene si se hizo la copia).

## Si algo sale mal (plan de vuelta)
Kapso sigue con los flujos guardados ("Menú sin IA" y el agente con IA). Para volver: en Kapso → Phone numbers → conectar de nuevo el número por coexistencia y activar el disparador del "Menú sin IA".
