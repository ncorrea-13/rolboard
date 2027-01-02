import { Callout, Code } from "../../components/HelpBlocks";
import { MarkdownText } from "../../components/MarkdownText";
import type { BilingualPage } from "./shared";
import { ES_CALLOUT, EN_CALLOUT, ES_TABLE, EN_TABLE } from "./shared";

export const escribir: BilingualPage = {
  es: {
    id: "escribir",
    title: "Escribir y buscar",
    summary: "Búsqueda, imágenes y formato de texto.",
    sections: [
      {
        id: "buscar",
        title: "Búsqueda y atajos",
        body: (
          <>
            <p>
              La lupa de la barra lateral busca en toda la campaña: NPCs,
              jugadores, ubicaciones, facciones, arcos, misiones, sesiones,
              encuentros, lore, secretos, notas, objetos, monedas y eventos de
              la línea de tiempo. Desde cualquier pantalla también se abre con{" "}
              <kbd>Ctrl</kbd> + <kbd>K</kbd>.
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
              <em>Subir imagen</em>. Si la entidad es nueva, la imagen se guarda
              al crear la entidad.
            </p>
            <ul>
              <li>Formatos PNG y JPEG, hasta 5 MiB.</li>
              <li>
                Las imágenes muy grandes se reducen a 1600 px antes de subirse.
              </li>
              <li>
                Sin imagen, la ficha muestra las iniciales con el color de su
                tipo.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "formato",
        title: "Formato de texto",
        body: (
          <>
            <p>
              Los campos que dicen <em>(admite Markdown)</em> aceptan formato.
              Escribe el símbolo y ve el resultado.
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
                    Un encabezado. Más <code>#</code>, más chico.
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
            <p>
              Para destacar algo, usa un aviso al estilo Obsidian. Escribe{" "}
              <code>{"> [!TIPO] Título"}</code> y el texto debajo, así:
            </p>
            <Code>{ES_CALLOUT}</Code>
            <Callout kind="note" title="Nota">
              Una nota informativa.
            </Callout>
            <p>Las tablas se escriben con barras verticales:</p>
            <MarkdownText text={ES_TABLE} />
          </>
        ),
      },
    ],
  },
  en: {
    id: "write",
    title: "Writing and search",
    summary: "Search, images and text formatting.",
    sections: [
      {
        id: "search",
        title: "Search and shortcuts",
        body: (
          <>
            <p>
              The search icon in the sidebar searches the whole campaign: NPCs,
              players, locations, factions, arcs, quests, sessions, encounters,
              lore, secrets, notes, items, currencies and timeline events. From
              any screen, you can also open it with <kbd>Ctrl</kbd> +{" "}
              <kbd>K</kbd>.
            </p>
            <p>
              Type, move between results with the arrow keys, and confirm with{" "}
              <kbd>Enter</kbd> to go straight to the sheet.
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
              can have an image. Upload it from the editor with{" "}
              <em>Upload image</em>. If the entry is new, the image is saved
              when you create it.
            </p>
            <ul>
              <li>PNG and JPEG formats, up to 5 MiB.</li>
              <li>
                Very large images are scaled down to 1600 px before upload.
              </li>
              <li>
                Without an image, the sheet shows initials in its type's color.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "formatting",
        title: "Text formatting",
        body: (
          <>
            <p>
              Fields marked <em>(supports Markdown)</em> accept formatting. Type
              the symbol and see the result.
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
                    A heading. More <code>#</code>, smaller.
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
            <p>
              To highlight something, use an Obsidian-style notice. Write{" "}
              <code>{"> [!TYPE] Title"}</code> and the text below it, like this:
            </p>
            <Code>{EN_CALLOUT}</Code>
            <Callout kind="note" title="Note">
              An informative note.
            </Callout>
            <p>Tables are written with vertical bars:</p>
            <MarkdownText text={EN_TABLE} />
          </>
        ),
      },
    ],
  },
};
