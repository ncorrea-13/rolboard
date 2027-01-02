# Plan: reescribir la ayuda desde cero

Estado: Fase 0 y Fase 1 hechas, Fase 2 hecha. Commit `bad206f` en `feat/ux-unsaved-guard-copy` (sin pushear). Pendientes: Fase 3 (escritura), Fase 4 (shell y enlaces), Fase 5 (revisión), y el test de citas de botones (diferido).

Hallazgos de Fase 0 (verificados en código):
- El reimportado por vault lee 7 carpetas: NPC, Locaciones, Grupos, Sesiones, Jugadores, Arcos y Lore (`server/internal/vault/mapper.go`). Quests, Secretos, Notas, Objetos, Monedas, Línea de tiempo y Encuentros no se reimportan.
- El export excluye la papelera (los repos filtran `deleted_at IS NULL`) y no incluye el código de acceso.
- Borrar una nota del vault manda la entidad a la papelera en el próximo reindexado (`docs/VAULT_INDEXER.md`, cleanup).
- Sync escritorio: 30 s tras el último cambio (`pushDelay` en `cmd/desktop/main.go`). Android: push en `onPause`, pull en `onResume` (`MainActivity.kt`).

Fase 2 usó `client/src/screens/help-content/` en vez de `help/`, para no chocar con `Help.tsx` en sistemas case-insensitive. Base analizada: `client/src/screens/Help.tsx`, `helpContent.tsx` (1985 líneas, ES y EN), `components/HelpBlocks.tsx`, claves `help.*`, `campaignSettings.*`, `syncDir.*` de `i18n.ts`, y `docs/DECISIONS.md`, `DESKTOP.md`, `API.md`.

## 1. Diagnóstico

### Lo que está mal

1. **Se organiza por inventario, no por tarea.** Las 8 páginas siguen la barra lateral (Campaña, Combate, Herramientas...). Quien llega con "quiero llevar mi campaña al teléfono" no sabe en qué página buscar. Secretos, Notas y Misiones tienen un párrafo cada uno y ocupan una entrada del índice igual que Combate.
2. **Tres lectores en un texto.** Hay 15 bloques `ForMode` y secciones con `modes`. Cada cambio se escribe tres veces, en dos idiomas. Eso explica los desfases entre la ayuda y la app.
3. **Jerga interna en texto de usuario.** "indexer", "reindexar", "vault", "MCP", "snapshot", "SQLite", "volumen", "contenedores". Un DM que no es técnico se pierde en la primera frase de Obsidian y de Datos.
4. **Datos es la página más confusa porque mezcla tres cosas distintas** y nunca las compara:
   - **Exportar:** ZIP de notas Markdown. La UI lo titula "Respaldo".
   - **Copia de la base:** `rolboard.db` + `uploads/`. Es el respaldo completo, pero solo se puede hacer en servidor y escritorio.
   - **Carpeta de sincronización:** copia completa pensada para moverla entre dispositivos. En Android es la única copia posible.
   Nadie dice cuál usar para qué.
5. **Contradicción que introduje en el último commit (`3cc3a1f`, PR #154):** escribí que exportar "no reemplaza un respaldo". `DECISIONS.md` dice que el export "doubles as backup and as a way out" y la UI lo llama "Respaldo". La verdad intermedia es esta: el export incluye todo salvo la papelera y el código de acceso, pero al reimportarlo vía vault vuelven 7 tipos (NPC, Locaciones, Grupos, Sesiones, Jugadores, Arcos y Lore). Misiones, secretos y objetos quedan como texto sin restaurar. Es un respaldo legible y parcial, no una restauración.
6. **Markdown ocupa 3 secciones** (Markdown, Avisos, Tablas) con 90 líneas de tabla JSX. Es un tema de una página corta.
7. **La ayuda no se enlaza desde donde se necesita.** Los campos de ajustes (`syncDir.hint`, `campaignSettings.exportHint`) repiten una versión resumida y no llevan a la sección. `/help` no tiene anclas: no se puede abrir directo en "Sincronizar".
8. **Paginador lineal "3 / 8"** sugiere orden de lectura en una referencia. El índice lateral solo muestra las secciones de la página abierta.
9. **Un archivo de 2000 líneas** con ES y EN a 1000 líneas de distancia. Nada impide que una versión tenga una sección que la otra no tiene.

### Lo que funciona y se conserva

- El shell (`Help.tsx`): índice, paginado, `ForMode`, filtro por modo. Cambiar poco.
- La separación por modo en tiempo de ejecución: el lector solo ve su versión.
- `Callout`, tablas y listas numeradas para los pasos.
- El tono de segunda persona.

## 2. Estructura nueva (por tarea)

| # | Página | Responde | Contenido |
|---|---|---|---|
| 1 | Empezar | ¿Qué es esto y cómo arranco? | Qué es y qué no es. Crear la campaña (por modo). Primera sesión en 5 pasos. Mapa de la pantalla en una lista corta. |
| 2 | Dirigir una sesión | ¿Cómo uso Rolboard en la mesa? | Planificar, jugar, cerrar. Combate paso a paso. Notas sueltas. Temas sensibles. |
| 3 | Armar el mundo | ¿Qué guardo y dónde? | Una tabla "Qué quieres guardar / Dónde / Qué trae" (arcos, NPCs, jugadores, ubicaciones, facciones, misiones, objetos, secretos, lore, línea de tiempo). Tipos y categorías. Papelera. |
| 4 | Escribir y buscar | ¿Cómo escribo más rápido? | Búsqueda y atajos. Imágenes. Markdown, avisos y tablas en una sola sección con ejemplos. |
| 5 | Tus datos | ¿Cómo no pierdo la campaña? | Tabla de decisión. Dónde se guarda. Copia completa. Exportar. Usar otro dispositivo. Actualizar. Acceso (solo servidor). |
| 6 | Conectar con otras herramientas | ¿Uso Obsidian o IA? | Obsidian (traer notas). Agentes de IA. Cada una con "qué hace / qué no hace / pasos". |
| 7 | Acerca de | Créditos y licencia | Sin cambios de fondo. |

Cambios de estructura frente a hoy: 8 páginas a 7, "La campaña" deja de ser 12 mini-secciones y pasa a una tabla, Markdown baja de 3 secciones a 1, Obsidian y Agentes se juntan.

## 3. Página "Tus datos" (la más importante)

Arranca con la tabla de decisión. Borrador:

| Quiero | Hago esto | Qué obtengo |
|---|---|---|
| Una copia por si pierdo todo | Servidor y escritorio: copiar `rolboard.db` y `uploads/`. Android: usar la carpeta de sincronización. | Todo, para restaurar tal cual. |
| Leer o editar mi campaña como texto, por ejemplo en Obsidian | Ajustes de la campaña, **Exportar campaña** | ZIP de notas Markdown. Sin papelera ni código de acceso. |
| Usar la campaña en otro dispositivo | **Carpeta de sincronización** en Ajustes de la app | Una copia completa que Syncthing o tu nube lleva a los demás dispositivos. Un dispositivo por vez. |
| Pasar de servidor a escritorio | Copiar la base y `uploads/` a la carpeta de datos | La campaña completa. |

Reglas de redacción de esta página:
- Una frase explica la **diferencia**: exportar saca texto legible, sincronizar mueve la campaña completa.
- El export dice la verdad completa: incluye todo menos papelera y código de acceso. Al volver a leerlo como vault, solo se reconstruyen NPC, Locaciones, Grupos, Sesiones, Jugadores, Arcos y Lore.
- Sync: un aviso corto con el conflicto (`rolboard.conflict.db`) y cuándo guarda (30 s después del último cambio en escritorio, al pasar a segundo plano en Android).
- Cambio de UI opcional: renombrar el título "Respaldo" de los ajustes de la campaña a "Copia en Markdown", para que coincida con lo que ofrece.

## 4. Reglas de redacción (aplicar `stop-slop`)

- Segunda persona, verbos en imperativo para los pasos, sujeto humano en las demás frases.
- Una idea por párrafo. Un paso por viñeta numerada.
- Sin adverbios, sin guiones largos, sin "es importante destacar", sin cierres de frase tipo eslogan.
- Primera mención de un término técnico se explica en media frase. Después se usa igual siempre.
- Glosario fijo (se usa el mismo término en UI, ES y EN): vault, reindexar, papelera, carpeta de sincronización, código de acceso, clave de admin.
- Prohibido en texto de usuario salvo en "Dónde se guardan" y en nombres de archivo: indexer, snapshot, SQLite, contenedor, volumen, MCP suelto (siempre "asistentes de IA que usan MCP").
- Cada sección abre con lo que **hace** la función, no con su nombre interno.
- Las pistas de la UI (`*.hint`) tienen una frase y un enlace a la sección. El detalle vive solo en la ayuda.

## 5. Plan de ejecución

Una capa por vez, verificando cada paso. Rama nueva desde `dev` tras mergear #154, o encima de `feat/ux-unsaved-guard-copy` si no se mergea antes.

### Fase 0: verificar hechos (sin cambios)
Antes de escribir, confirmar contra el código cada afirmación que la ayuda hará:
- Qué restaura el reindexado (`server/internal/vault`) y qué ignora.
- Qué excluye el export (`server/internal/export`): papelera, código de acceso.
- Tiempos de sync por plataforma (`internal/desktop/runtime.go`, `server/mobile/mobile.go`).
- Si Android exporta ZIP y dónde lo guarda.
- Texto exacto de cada botón y título en `i18n.ts` (la ayuda cita esos nombres).
Salida: lista de hechos verificados con archivo y línea, en el PR.

### Fase 1: red de seguridad
- Test: ES y EN tienen las mismas páginas, mismos `id` de sección y mismos `modes`. Hoy no lo impide nada.
- Test: toda cita de botón en la ayuda existe como clave en `i18n.ts`.
Archivos: `client/src/screens/helpContent.test.tsx`.

### Fase 2: partir el archivo
`helpContent.tsx` (1985 líneas) pasa a un archivo por página, con ES y EN juntos:
```text
client/src/screens/help/
├── index.ts          # arma helpContent
├── start.tsx         # { es, en }
├── session.tsx
├── world.tsx
├── write.tsx
├── data.tsx
├── connect.tsx
└── about.tsx
```
Sin cambio de contenido. Los tests de la fase 1 siguen verdes.

### Fase 3: escribir, página por página
Orden: Datos, Empezar, Dirigir una sesión, Armar el mundo, Escribir y buscar, Conectar, Acerca de. Cada página: ES, luego EN, un commit. Cada commit pasa `pnpm test`, `pnpm lint`, `pnpm format:check`, `pnpm build`.

### Fase 4: shell y enlaces (cambio chico en `Help.tsx`)
- Anclas: `/help#sync` abre la página y la sección correctas.
- Enlace "Ver en la ayuda" desde `syncDir.hint`, `campaignSettings.exportHint` y la sección de agentes.
- Bloque "Quiero..." al inicio de la ayuda con 6 atajos a las secciones más buscadas.
- Quitar el "3 / 8" del paginador si la página ya no se lee en orden.

### Fase 5: revisión
- Leer cada página como alguien que nunca usó la app y tachar jerga con el glosario.
- Probar las 5 tareas en cada modo (web, escritorio, Android): crear campaña, planificar y jugar una sesión, exportar, usar otro dispositivo, conectar un asistente.
- Revisión final con `stop-slop` (puntuación mínima 35/50 por página).

## 6. Riesgos y decisiones abiertas

1. **Alcance:** son unas 1500 líneas de contenido nuevo entre ES y EN. Cada fase se mergea sola para no bloquear la app.
2. **`Callout` envuelve el contenido en un `<p>`.** No admite listas ni tablas adentro. Hay que evitarlo o arreglar el componente.
3. **Rama:** ¿encima de #154 o nueva desde `dev` cuando #154 se mergee? Recomiendo lo segundo, para que la reescritura se revise sola.
4. **Título "Respaldo" del export:** ¿renombrar en UI (recomendado) o dejar y explicar en la ayuda?
5. **Android:** hay que confirmar en el teléfono lo que dice `DESKTOP.md` sobre el sync, que describe el runtime compartido.
6. **Deep links:** la app maneja el estado de ayuda con `helpOpen` en `App.tsx`. Las anclas piden tocar el router. Es el único cambio fuera del contenido.
