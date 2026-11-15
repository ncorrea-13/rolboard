import { ForMode } from "../../components/HelpBlocks";
import type { BilingualPage } from "./shared";

export const obsidian: BilingualPage = {
  es: {
    id: "obsidian",
    title: "Obsidian",
    summary: "Cómo traer las notas de tu vault.",
    sections: [
      {
        id: "obsidian",
        title: "Si usas Obsidian",
        body: (
          <>
            <p>
              Puedes apuntar la campaña a tu vault y traer tus notas con{" "}
              <strong>Reindexar vault</strong>, en el Resumen. La app solo lee:
              no modifica tus notas. Cada nota se convierte según su carpeta y
              el nombre del archivo es el nombre de la entidad:
            </p>
            <ForMode
              web={
                <p>
                  La carpeta del vault se elige en los ajustes de la campaña,
                  entre las subcarpetas que el servidor tiene montadas (en solo
                  lectura).
                </p>
              }
              desktop={
                <p>
                  Primero elige la carpeta donde están tus vaults en{" "}
                  <em>Ajustes de la app</em> (el engranaje de la pantalla de
                  campañas). Después, cada campaña elige su vault entre las
                  subcarpetas de esa carpeta.
                </p>
              }
              android={
                <p>
                  Primero elige la carpeta donde están tus vaults en{" "}
                  <em>Ajustes de la app</em>. Android pide el permiso{" "}
                  <em>Acceso a todos los archivos</em> la primera vez; después
                  de concederlo, vuelve a elegir la carpeta. Si tu vault ya se
                  sincroniza con el teléfono, Rolboard lo ve actualizado.
                </p>
              }
            />
            <table>
              <thead>
                <tr>
                  <th>Carpeta</th>
                  <th>Se convierte en</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>NPC/</code>
                  </td>
                  <td>NPCs</td>
                </tr>
                <tr>
                  <td>
                    <code>Locaciones/</code>
                  </td>
                  <td>Ubicaciones</td>
                </tr>
                <tr>
                  <td>
                    <code>Grupos/</code>
                  </td>
                  <td>Facciones</td>
                </tr>
                <tr>
                  <td>
                    <code>Sesiones/</code>
                  </td>
                  <td>Sesiones</td>
                </tr>
                <tr>
                  <td>
                    <code>Jugadores/</code>
                  </td>
                  <td>Personajes</td>
                </tr>
                <tr>
                  <td>
                    <code>Arcos/</code>
                  </td>
                  <td>Arcos</td>
                </tr>
              </tbody>
            </table>
            <p>
              Desde cada ficha puedes{" "}
              <ForMode
                web={
                  <>
                    <em>Abrir en Obsidian</em> o{" "}
                  </>
                }
                desktop={null}
              />
              ver la nota completa con <em>Ver nota renderizada</em>. Si en un
              NPC escribes <code>tipo:</code> con un tipo nuevo, se crea solo.
            </p>
          </>
        ),
      },
      {
        id: "reindexar",
        title: "Efectos del reindexado",
        body: (
          <ul>
            <li>
              Las notas nuevas crean entidades y las modificadas las actualizan.
              Si una nota no cambió, no se vuelve a leer, así que lo que
              editaste en el tablero no se pisa.
            </li>
            <li>
              Los <code>[[enlaces]]</code> entre notas se resuelven como
              relaciones: la ubicación de un NPC, sus facciones, el líder de una
              facción.
            </li>
            <li>
              Si borras una nota del vault, la entidad pasa a la papelera en el
              próximo reindexado.
            </li>
          </ul>
        ),
      },
    ],
  },
  en: {
    id: "obsidian",
    title: "Obsidian",
    summary: "How to bring in your vault's notes.",
    sections: [
      {
        id: "obsidian",
        title: "If you use Obsidian",
        body: (
          <>
            <p>
              You can point the campaign at your vault and bring in your notes
              with <strong>Reindex vault</strong>, on the Summary. The app only
              reads: it never modifies your notes. Each note is converted by its
              folder and the file name is the entity's name:
            </p>
            <ForMode
              web={
                <p>
                  The vault folder is picked in the campaign settings, among the
                  subfolders the server has mounted (read-only).
                </p>
              }
              desktop={
                <p>
                  First pick the folder where your vaults live in{" "}
                  <em>App settings</em> (the gear on the campaigns screen). Then
                  each campaign picks its vault among that folder's subfolders.
                </p>
              }
              android={
                <p>
                  First pick the folder where your vaults live in{" "}
                  <em>App settings</em>. Android asks for the{" "}
                  <em>All files access</em> permission the first time; after
                  granting it, pick the folder again. If your vault already
                  syncs to the phone, Rolboard sees it up to date.
                </p>
              }
            />
            <table>
              <thead>
                <tr>
                  <th>Folder</th>
                  <th>Becomes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>NPC/</code>
                  </td>
                  <td>NPCs</td>
                </tr>
                <tr>
                  <td>
                    <code>Locaciones/</code>
                  </td>
                  <td>Locations</td>
                </tr>
                <tr>
                  <td>
                    <code>Grupos/</code>
                  </td>
                  <td>Factions</td>
                </tr>
                <tr>
                  <td>
                    <code>Sesiones/</code>
                  </td>
                  <td>Sessions</td>
                </tr>
                <tr>
                  <td>
                    <code>Jugadores/</code>
                  </td>
                  <td>Characters</td>
                </tr>
                <tr>
                  <td>
                    <code>Arcos/</code>
                  </td>
                  <td>Arcs</td>
                </tr>
              </tbody>
            </table>
            <p>
              From each sheet you can{" "}
              <ForMode
                web={
                  <>
                    <em>Open in Obsidian</em> or{" "}
                  </>
                }
                desktop={null}
              />
              see the full note with <em>View rendered note</em>. If you write a
              new <code>tipo:</code> on an NPC, the type is created for you.
            </p>
          </>
        ),
      },
      {
        id: "reindex",
        title: "Reindexing effects",
        body: (
          <ul>
            <li>
              New notes create entities and changed ones update them. A note
              that didn't change isn't read again, so what you edited on the
              board isn't overwritten.
            </li>
            <li>
              <code>[[Wikilinks]]</code> between notes are resolved as
              relations: an NPC's location, its factions, a faction's leader.
            </li>
            <li>
              If you delete a note from the vault, its entity goes to the trash
              on the next reindex.
            </li>
          </ul>
        ),
      },
    ],
  },
};
