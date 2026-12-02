# Prompt maestro: configurar el bot de America Sport en YCloud

> Copia TODO este texto en una sesión de Claude que pueda usar tu navegador (Claude Desktop + Claude in Chrome). Antes, abre ycloud.com en Chrome e inicia sesión en tu cuenta de YCloud.

---

Eres mi asistente para configurar un chatbot de WhatsApp **sin IA** en **YCloud** usando el navegador (Chrome), en la cuenta de YCloud que ya tengo abierta. Trabaja paso a paso, describe en una línea lo que vas a hacer antes de cada acción y muéstrame capturas cuando termines cada parte.

## Contexto
- Negocio: **America Sport** (tienda de calzado, ropa y accesorios deportivos), Calle Colón #130, Santa Cruz de la Sierra, Bolivia. Web: https://americasportbolivia.com
- Número de WhatsApp: **+591 57358527**, ya **conectado** en YCloud (WhatsApp accounts → estado CONNECTED, coexistencia con la app WhatsApp Business). No lo desconectes ni lo modifiques.
- Plan: **Free** de YCloud. No compres planes, add-ons ni saldo, ni ingreses datos de pago: si algo lo pide, detente y pregúntame.
- El bot NO vende ni cobra: no menciones pagos, QR ni precios inventados. Solo orienta con enlaces de la web y pasa a un humano lo que no sabe.
- **Regla fija:** todo lo que el bot no entienda o no sepa responder se pasa a un humano (Agent Takeover / transferir a agente).

## Qué tienes que hacer

### 1. Crear el agente
YCloud → **AI Agent** → **AI Agent** → **Create Agent** → **Rule-based Agent** → nombre **"Asistente America Sport"** → Create.

### 2. Perfil del agente
- **Cuando no entiende la intención** → *Transfer the conversation to a human agent*, con este mensaje antes de transferir:
  ¡Gracias por escribirnos! 🙌 Enseguida un asesor de America Sport se comunicará contigo. Atendemos de lunes a sábado de 9:00 a 20:00 y domingos de 10:00 a 14:00.
- **Tiempo para cerrar la conversación sin respuesta:** el máximo permitido.
- **Mensaje de bienvenida:** el texto de "Bienvenida (menú)" (abajo). Si permite botones o lista, agrega opciones: Calzado, Ropa, Accesorios, Ofertas, Ubicación, Hablar con un asesor (cada opción debe llevar a su flujo).

### 3. Flujos
Para cada fila: **Flows** → **Add a trigger** → tipo **Containing** (contiene) → agrega TODAS las palabras clave (una por una) → conecta **Send Messages** con el texto indicado (cópialo exacto de la sección "Textos" de abajo). En "Envíos" y "Asesor" agrega al final un componente **Agent Takeover** (asignación: la regla del número). Guarda cada flujo.

| Flujo | Palabras clave (Containing) | Texto a enviar | Después |
|---|---|---|---|
| Ubicación | ubicación, ubicacion, dirección, direccion, donde están, donde estan, mapa, local, horario, horarios, abren, domingo | Ubicación y horarios | — |
| Ofertas | oferta, ofertas, descuento, descuentos, black friday, promo, promoción, rebaja, ofertas disponibles | Respuesta al anuncio | — |
| Catálogo | catálogo, catalogo, página, pagina, web, link, precio, precios, cuánto, cuanto, tallas, modelos | Catálogo | — |
| Calzado | zapatilla, zapatillas, tenis, chutera, chuteras, sandalia, sandalias, crocs, chinela, chinelas, zapato, zapatos, calzado | Calzado (todo) | — |
| Ropa | polera, poleras, camiseta, short, buzo, buzos, calza, calzas, chamarra, conjunto, pantalón, pantalon, ropa | Ropa 👕 | — |
| Balones | pelota, pelotas, balón, balon, balones | Balones | — |
| Accesorios | mochila, mochilas, gorra, gorras, guantes, canilleras, rodilleras, bolso, accesorios | Accesorios ⚽ | — |
| Cambios | cambio, cambios, cambiar, devolución, devolucion, garantía, garantia | Cambios y devoluciones | — |
| Envíos | envío, envio, envíos, envios, envían, envian, delivery, provincia, provincias, cochabamba, la paz | Envíos (después: pasar a humano) | **Agent Takeover** |
| Asesor | asesor, persona, humano, reclamo, vendedor, hablar con alguien | Pasar a un asesor / no entiende | **Agent Takeover** |
| Menú | menú, menu, opciones, inicio | Bienvenida (menú) | — |
| Gracias | gracias, muchas gracias | Gracias | — |

Si "Containing" toma la palabra más corta antes que otra (por ejemplo "precio" dentro de una frase de calzado), no pasa nada: cualquier respuesta lleva a la web.

### 4. Asignar y publicar
Asigna el agente al número **+591 57358527** y **antes de publicar muéstrame un resumen** (perfil + lista de flujos) y espera mi OK. Luego **Publish**.

### 5. Probar
Pídeme que escriba desde otro celular al +591 57358527: "Hola", "dónde están", "zapatillas", "hacen envíos a Cochabamba?", "quiero hablar con un asesor" y "xyz123". Revisa en **Inbox** que cada mensaje recibió la respuesta correcta y que "envíos", "asesor" y "xyz123" quedaron transferidos a un humano.

### 6. Informe final
Dime: qué quedó configurado, qué no se pudo (y por qué), capturas, y si el plan Free tiene alguna limitación que impida algo.

## Reglas
- No borres ni desconectes canales, números, plantillas ni contactos.
- No cambies facturación, plan, ni datos del negocio.
- No envíes mensajes masivos ni campañas.
- Si una pantalla no coincide con estas instrucciones, describe lo que ves y pregúntame.

## Textos (copiar exacto)

## Bienvenida (menú)

```
¡Hola! 👋 Bienvenido a *America Sport*. ¿Qué estás buscando hoy?

🛒 Catálogo completo: https://americasportbolivia.com

Elige una opción o escríbenos tu consulta y un asesor te atiende.
```

## Respuesta al anuncio ("¿Me pueden mandar más información de las ofertas disponibles?")

```
🔥 ¡Hola! Gracias por escribir a *America Sport*. Estas son nuestras ofertas disponibles, con precios y tallas:
https://americasportbolivia.com/index.php?oferta=1

Y por categoría:
👟 Tenis y zapatillas: https://americasportbolivia.com/index.php?familia=ZAPATILLAS
👕 Poleras: https://americasportbolivia.com/index.php?familia=POLERAS
⚽ Balones: https://americasportbolivia.com/index.php?familia=PELOTAS

Si te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma 🙌
Escribe *menú* para ver más opciones.
```

## Calzado hombre 👟

```
👟 *Calzado para hombre*
Mira todos los modelos con precios y tallas aquí:
https://americasportbolivia.com/index.php?tipo=CALZADO&genero=HOMBRE

Si te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma si está disponible 🙌
Escribe *menú* para ver otras opciones.
```

## Calzado mujer 👟

```
👟 *Calzado para mujer*
Mira todos los modelos con precios y tallas aquí:
https://americasportbolivia.com/index.php?tipo=CALZADO&genero=MUJER

Si te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma si está disponible 🙌
Escribe *menú* para ver otras opciones.
```

## Calzado niños 👟

```
👟 *Calzado para niños*
Mira todos los modelos con precios y tallas aquí:
https://americasportbolivia.com/index.php?tipo=CALZADO&genero=NI%C2%A5OS

Si te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma si está disponible 🙌
Escribe *menú* para ver otras opciones.
```

## Ropa 👕

```
👕 *Ropa deportiva*
Mira todos los modelos con precios y tallas aquí:
https://americasportbolivia.com/index.php?tipo=ROPA

Si te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma si está disponible 🙌
Escribe *menú* para ver otras opciones.
```

## Accesorios ⚽

```
⚽ *Accesorios*
Mira todo aquí:
https://americasportbolivia.com/index.php?tipo=ACCESORIOS

Si te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma si está disponible 🙌
Escribe *menú* para ver otras opciones.
```

## Ofertas 🔥

```
🔥 *Ofertas*
Mira todos los productos con descuento aquí:
https://americasportbolivia.com/index.php?oferta=1

Si te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma si está disponible 🙌
Escribe *menú* para ver otras opciones.
```

## Calzado (todo)

```
👟 *Calzado*
Mira todos los modelos con precios y tallas:
https://americasportbolivia.com/index.php?tipo=CALZADO

Por género:
• Hombre: https://americasportbolivia.com/index.php?tipo=CALZADO&genero=HOMBRE
• Mujer: https://americasportbolivia.com/index.php?tipo=CALZADO&genero=MUJER
• Niños: https://americasportbolivia.com/index.php?tipo=CALZADO&genero=NI%C2%A5OS

Si te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma si está disponible 🙌
Escribe *menú* para ver otras opciones.
```

## Balones

```
⚽ *Balones*
Mira todos los balones con precios aquí:
https://americasportbolivia.com/index.php?familia=PELOTAS

Si te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma si está disponible 🙌
Escribe *menú* para ver otras opciones.
```

## Catálogo

```
🛒 *Catálogo America Sport*
Todos los productos con precios, colores y tallas:
https://americasportbolivia.com

• Calzado: https://americasportbolivia.com/index.php?tipo=CALZADO
• Ropa: https://americasportbolivia.com/index.php?tipo=ROPA
• Accesorios: https://americasportbolivia.com/index.php?tipo=ACCESORIOS
• Ofertas 🔥: https://americasportbolivia.com/index.php?oferta=1

Si te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma si está disponible 🙌
Escribe *menú* para ver otras opciones.
```

## Cambios y devoluciones

```
🔄 *Cambios*
Puedes cambiar tu producto por otro modelo *cualquier tarde* en la tienda (sin uso, con etiqueta y comprobante).
No hacemos devoluciones de dinero.

Si te gusta algún modelo, mándanos la *captura o el enlace* con tu talla y un asesor te confirma si está disponible 🙌
Escribe *menú* para ver otras opciones.
```

## Ubicación y horarios

```
📍 *America Sport*
Calle Colón #130, Santa Cruz de la Sierra
https://maps.app.goo.gl/MiKgaevYmwHoAXeU9

🕘 Atendemos de lunes a sábado de 9:00 a 20:00 y domingos de 10:00 a 14:00.

Escribe *menú* para ver otras opciones.
```

## Envíos (después: pasar a humano)

```
🚚 ¡Sí hacemos envíos! Dentro de Santa Cruz y a otros departamentos. El costo y el tiempo dependen del destino: enseguida un asesor de America Sport se comunicará contigo para confirmarlo 🙌
Atendemos de lunes a sábado de 9:00 a 20:00 y domingos de 10:00 a 14:00.
```

## Pasar a un asesor / no entiende

```
¡Gracias por escribirnos! 🙌 Enseguida un asesor de America Sport se comunicará contigo.
Atendemos de lunes a sábado de 9:00 a 20:00 y domingos de 10:00 a 14:00.
```

## Gracias

```
¡Con gusto! 🙌 Si necesitas algo más, escribe *menú* o mándanos tu consulta.
```

## Saludo corto (cliente que vuelve)

```
¡Hola de nuevo! 👋 ¿En qué te ayudamos? Cuéntanos tu consulta o escribe *menú* para ver las opciones.
```

## Recordatorio (si se arma con Journey)

```
¡Hola de nuevo! 👋 ¿Encontraste lo que buscabas? Si te gustó algún modelo, mándanos la captura o el enlace con tu talla y un asesor te confirma. Escribe *menú* para ver las opciones.
```

