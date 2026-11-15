import { Callout, CalloutTypes, Code } from "../../components/HelpBlocks";
import { MarkdownText } from "../../components/MarkdownText";
import type { BilingualPage } from "./shared";
import { ES_CALLOUT, EN_CALLOUT, ES_TABLE, EN_TABLE } from "./shared";

export const herramientas: BilingualPage = {
  es: {
    id: "herramientas",
    title: "Herramientas",
    summary: "Búsqueda, imágenes y formato de texto.",
    sections: [
      {
        id: "buscar",
        title: "Búsqueda y atajos",
        body: (
          <>
            <p>
              La lupa de la barra lateral abre la búsqueda en toda la campaña:
              NPCs, jugadores, ubicaciones, facciones, arcos, misiones,
              sesiones, encuentros, lore, secretos, notas, objetos, monedas y
              eventos de la línea de tiempo. Desde cualquier pantalla también la
              abres con <kbd>Ctrl</kbd> + <kbd>K</kbd>.
            </p>
            <p>
              Escribe, muévete entre los resultados con las flechas y confirma
              con <kbd>Enter</kbd> para ir directo a la ficha.
            </p>
          </>
        ),
      },
      {
        id: "imagenes",
        title: "Imágenes",
        body: (
          <>
            <p>
              NPCs, jugadores, ubicaciones, facciones, objetos, arcos, lore y
              misiones admiten una imagen. Súbela desde el editor con{" "}
              <em>Subir imagen</em>. Si la entidad es nueva, se guarda al
              crearla.
            </p>
            <ul>
              <li>Formatos PNG y JPEG, hasta 5 MiB.</li>
              <li>Las muy grandes se reducen a 1600 px antes de subir.</li>
              <li>
                Sin imagen se muestran las iniciales con el color del tipo.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "markdown",
        title: "Markdown en cinco minutos",
        body: (
          <>
            <p>
              Markdown es texto con unos pocos símbolos que le dan formato. Los
              más usados:
            </p>
            <table>
              <thead>
                <tr>
                  <th>Escribes</th>
                  <th>Resultado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>## Título</code>
                  </td>
                  <td>
                    <strong>Un encabezado</strong> (más <code>#</code>, más
                    chico)
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>**texto**</code>
                  </td>
                  <td>
                    <strong>negrita</strong>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>*texto*</code>
                  </td>
                  <td>
                    <em>cursiva</em>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>- elemento</code>
                  </td>
                  <td>lista con viñetas</td>
                </tr>
                <tr>
                  <td>
                    <code>1. paso</code>
                  </td>
                  <td>lista numerada</td>
                </tr>
                <tr>
                  <td>
                    <code>[texto](https://…)</code>
                  </td>
                  <td>un enlace</td>
                </tr>
                <tr>
                  <td>
                    <code>&gt; cita</code>
                  </td>
                  <td>un bloque de cita</td>
                </tr>
                <tr>
                  <td>
                    <code>`código`</code>
                  </td>
                  <td>
                    <code>texto en monoespaciado</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>---</code>
                  </td>
                  <td>una línea separadora</td>
                </tr>
              </tbody>
            </table>
            <p>Deja una línea en blanco entre párrafos.</p>
          </>
        ),
      },
      {
        id: "formato",
        title: "Avisos",
        body: (
          <>
            <p>
              Los campos que dicen <em>(admite Markdown)</em> aceptan texto con
              formato. Para destacar algo, usa un aviso al estilo Obsidian:
            </p>
            <Code>{ES_CALLOUT}</Code>
            <Callout kind="note" title="Nota">
              Una nota informativa.
            </Callout>
            <Callout kind="warning" title="Título propio">
              Algo que no hay que olvidar.
            </Callout>
            <p>
              Tipos disponibles (los mismos de Obsidian, sin distinguir
              mayúsculas):
            </p>
            <CalloutTypes aliasLabel="alias" />
          </>
        ),
      },
      {
        id: "tablas",
        title: "Tablas",
        body: (
          <>
            <p>
              Los campos con Markdown aceptan tablas. La segunda fila separa el
              encabezado del cuerpo:
            </p>
            <Code>{ES_TABLE}</Code>
            <p>Se ve así:</p>
            <MarkdownText text={ES_TABLE} />
          </>
        ),
      },
    ],
  },
  en: {
    id: "tools",
    title: "Tools",
    summary: "Search, images and text formatting.",
    sections: [
      {
        id: "search",
        title: "Search and shortcuts",
        body: (
          <>
            <p>
              The magnifier in the sidebar opens a search across the whole
              campaign: NPCs, players, locations, factions, arcs, quests,
              sessions, encounters, lore, secrets, notes, items, currencies and
              timeline events. From any screen you can also open it with{" "}
              <kbd>Ctrl</kbd> + <kbd>K</kbd>.
            </p>
            <p>
              Type, move through the results with the arrow keys and press{" "}
              <kbd>Enter</kbd> to jump straight to the sheet.
            </p>
          </>
        ),
      },
      {
        id: "images",
        title: "Images",
        body: (
          <>
            <p>
              NPCs, players, locations, factions, items, arcs, lore and quests
              support one image. Upload it from the editor with{" "}
              <em>Upload image</em>: on a new entity it's saved when you create
              it.
            </p>
            <ul>
              <li>PNG and JPEG, up to 5 MiB.</li>
              <li>
                Very large ones are downscaled to 1600 px before uploading.
              </li>
              <li>
                Without an image you see the initials in the type's colour.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "markdown",
        title: "Markdown in five minutes",
        body: (
          <>
            <p>
              Markdown is plain text with a few symbols that give it formatting.
              The ones you'll use most:
            </p>
            <table>
              <thead>
                <tr>
                  <th>You type</th>
                  <th>Result</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>## Title</code>
                  </td>
                  <td>
                    <strong>A heading</strong> (more <code>#</code>, smaller)
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>**text**</code>
                  </td>
                  <td>
                    <strong>bold</strong>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>*text*</code>
                  </td>
                  <td>
                    <em>italic</em>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>- item</code>
                  </td>
                  <td>bulleted list</td>
                </tr>
                <tr>
                  <td>
                    <code>1. step</code>
                  </td>
                  <td>numbered list</td>
                </tr>
                <tr>
                  <td>
                    <code>[text](https://…)</code>
                  </td>
                  <td>a link</td>
                </tr>
                <tr>
                  <td>
                    <code>&gt; quote</code>
                  </td>
                  <td>a quote block</td>
                </tr>
                <tr>
                  <td>
                    <code>`code`</code>
                  </td>
                  <td>
                    <code>monospaced text</code>
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>---</code>
                  </td>
                  <td>a divider line</td>
                </tr>
              </tbody>
            </table>
            <p>Leave a blank line between paragraphs.</p>
          </>
        ),
      },
      {
        id: "formatting",
        title: "Notices",
        body: (
          <>
            <p>
              Fields that say <em>(supports Markdown)</em> accept formatted
              text. To highlight something, use an Obsidian-style notice:
            </p>
            <Code>{EN_CALLOUT}</Code>
            <Callout kind="note" title="Note">
              An informative note.
            </Callout>
            <Callout kind="warning" title="Custom title">
              Something not to forget.
            </Callout>
            <p>Available types (same as Obsidian, case-insensitive):</p>
            <CalloutTypes aliasLabel="aliases" />
          </>
        ),
      },
      {
        id: "tables",
        title: "Tables",
        body: (
          <>
            <p>
              Markdown fields accept tables. The second row separates the header
              from the body:
            </p>
            <Code>{EN_TABLE}</Code>
            <p>It looks like this:</p>
            <MarkdownText text={EN_TABLE} />
          </>
        ),
      },
    ],
  },
};
