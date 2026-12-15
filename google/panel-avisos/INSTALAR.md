# Instalar el panel de clientes interesados (Google, gratis)

Reemplaza el aviso por WhatsApp al encargado. El bot de Kapso manda cada cliente que necesita un asesor a esta página; el personal la abre en cualquier celular y toca **"Escribir por WhatsApp"**.

1. Con la cuenta de Google de la agencia, crea una **Hoja de cálculo nueva** en sheets.google.com y llámala "Avisos America Sport".
2. Menú **Extensiones → Apps Script**.
3. Borra lo que haya en `Código.gs` y pega todo el contenido de `Code.gs`.
4. En la línea `const CLAVE = 'CAMBIAR_POR_UNA_CLAVE_LARGA';` pon la clave que te pasó Claude (la misma que está en Kapso como `AVISOS_CLAVE`).
5. Botón **+** junto a "Archivos" → **HTML** → nombre **`Pagina`** (sin .html) → pega todo `Pagina.html`.
6. Guarda (ícono 💾).
7. **Implementar → Nueva implementación** → engranaje → **Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
   - **Implementar** → autoriza con tu cuenta (si dice "Google no verificó esta app": *Configuración avanzada → Ir a … (no seguro)* — es tu propio script).
8. Copia la **URL de la aplicación web** (termina en `/exec`) y pásasela a Claude: la conecta con Kapso y hace una prueba.
9. **Panel del personal:** `URL/exec?k=CLAVE` → ábrelo en cada celular y usa *Agregar a pantalla de inicio*. Toca **🔔 Activar sonido** para que suene con cada cliente nuevo mientras la página esté abierta.

La clave va en el enlace: compártelo solo con el personal. Para cambiarla: cámbiala en `Code.gs` (y vuelve a implementar con *Administrar implementaciones → Editar → Nueva versión*) y pásale la nueva a Claude para Kapso.
