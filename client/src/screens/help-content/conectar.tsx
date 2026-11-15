import { Callout, ForMode } from "../../components/HelpBlocks";
import type { BilingualPage } from "./shared";

export const conectar: BilingualPage = {
  es: {
    id: "conectar",
    title: "Conectar con otras herramientas",
    summary:
      "Trae las notas de tu vault de Obsidian y conecta asistentes de IA.",
    sections: [
      {
        id: "obsidian",
        title: "Traer notas de Obsidian",
        body: (
          <>
            <p>
              Puedes apuntar la campaña a tu vault y traer tus notas con{" "}
              <strong>Reindexar vault</strong>, en el Resumen. Rolboard solo lee
              el vault: nunca modifica tus notas. Cada carpeta se convierte en
              un tipo de dato, y el nombre del archivo es el nombre de la
              entidad.
            </p>
            <ForMode
              web={
                <p>
                  La carpeta del vault se elige en los ajustes de la campaña,
                  entre las subcarpetas que el servidor tiene montadas en solo
                  lectura.
                </p>
              }
              desktop={
                <p>
                  Primero elige la carpeta donde están tus vaults en{" "}
                  <em>Ajustes de la app</em>, el engranaje de la pantalla de
                  campañas. Después, cada campaña elige su vault entre las
                  subcarpetas de esa carpeta.
                </p>
              }
              android={
                <p>
                  Primero elige la carpeta donde están tus vaults en{" "}
                  <em>Ajustes de la app</em>. Android pide el permiso{" "}
                  <em>Acceso a todos los archivos</em> la primera vez. Después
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
                <tr>
                  <td>
                    <code>Lore/</code>
                  </td>
                  <td>Lore</td>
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
              ver la nota completa con <em>Ver nota renderizada</em>. Si
              escribes un
              <code> tipo:</code> nuevo en un NPC, el tipo se crea solo.
            </p>
          </>
        ),
      },
      {
        id: "obsidian-efectos",
        title: "Qué cambia al reindexar",
        body: (
          <ul>
            <li>
              Las notas nuevas crean entidades, y las modificadas las
              actualizan. Una nota que no cambió no se vuelve a leer, así que lo
              que editaste en el tablero no se pisa.
            </li>
            <li>
              Los enlaces <code>[[así]]</code> entre notas se convierten en
              relaciones: la ubicación de un NPC, sus facciones y el líder de
              una facción.
            </li>
            <li>
              Si borras una nota del vault, su entidad va a la papelera en el
              próximo reindexado.
            </li>
          </ul>
        ),
      },
      {
        id: "agentes-que",
        title: "Qué permite",
        modes: ["web", "desktop"],
        body: (
          <>
            <p>
              Rolboard puede hablar con asistentes de IA que soportan MCP:
              Claude (Desktop y Code), OpenCode, Codex y Antigravity. Con eso
              puedes pedirles que busquen en tu campaña, resuman una sesión o te
              ayuden a preparar la siguiente.
            </p>
            <p>
              Leen todo, incluidos los secretos. Crean y editan casi cualquier
              ficha: notas sueltas, NPCs, misiones, lore, objetos, ubicaciones,
              sesiones y más. No borran nada ni reindexan el vault.
            </p>
            <Callout
              kind="warning"
              title="Tu proveedor de IA recibe lo que el asistente lee"
            >
              Lo que el asistente lee de tu campaña viaja al servicio de IA que
              uses. Si no quieres que un secreto salga de tu máquina, no
              conectes ese cliente.
            </Callout>
          </>
        ),
      },
      {
        id: "agentes-escritorio",
        title: "Desde la app de escritorio",
        modes: ["desktop"],
        body: (
          <>
            <ol>
              <li>
                Abre <em>Ajustes de la app</em> y busca el bloque de agentes de
                IA.
              </li>
              <li>
                Activa <em>Permitir que agentes de IA se conecten</em>.
              </li>
              <li>
                Toca <em>Conectar</em> en el cliente que uses. Los que no tienes
                figuran como <em>No instalado</em>.
              </li>
              <li>Reinicia el cliente para que lea la configuración nueva.</li>
            </ol>
            <p>
              La app tiene que estar abierta mientras el asistente trabaja. Si
              la mueves o la actualizas y cambia su ubicación, toca{" "}
              <em>Reconectar</em>.
            </p>
          </>
        ),
      },
      {
        id: "agentes-web",
        title: "Desde un servidor (web)",
        modes: ["web"],
        body: (
          <>
            <p>
              El asistente corre en tu computadora y se conecta al servidor con{" "}
              <code>rolboard-mcp</code>, que descargas de la página de{" "}
              <em>Releases</em> del repositorio en GitHub.
            </p>
            <p>
              Después, en los ajustes de la campaña, abre{" "}
              <em>Conectar un agente de IA</em>. Ahí están el comando que se
              ejecuta una vez para guardar el código de acceso y el de tu
              cliente. Si cambias el código de la campaña, vuelve a ejecutar el
              primero.
            </p>
          </>
        ),
      },
    ],
  },
  en: {
    id: "connect",
    title: "Connecting other tools",
    summary: "Bring in your Obsidian vault's notes and connect AI assistants.",
    sections: [
      {
        id: "obsidian",
        title: "Bringing in Obsidian notes",
        body: (
          <>
            <p>
              You can point the campaign at your vault and bring in your notes
              with <strong>Reindex vault</strong>, on the Summary. Rolboard only
              reads the vault: it never changes your notes. Each folder becomes
              a type of data, and the file name is the entity's name.
            </p>
            <ForMode
              web={
                <p>
                  The vault folder is picked in the campaign settings, among the
                  subfolders the server has mounted read-only.
                </p>
              }
              desktop={
                <p>
                  First pick the folder where your vaults live in{" "}
                  <em>App settings</em>, the gear on the campaigns screen. Then
                  each campaign picks its vault among that folder's subfolders.
                </p>
              }
              android={
                <p>
                  First pick the folder where your vaults live in{" "}
                  <em>App settings</em>. Android asks for the{" "}
                  <em>All files access</em> permission the first time. After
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
                <tr>
                  <td>
                    <code>Lore/</code>
                  </td>
                  <td>Lore</td>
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
        id: "obsidian-effects",
        title: "What changes when you reindex",
        body: (
          <ul>
            <li>
              New notes create entities, and changed ones update them. A note
              that didn't change isn't read again, so what you edited on the
              board isn't overwritten.
            </li>
            <li>
              <code>[[links]]</code> between notes become relations: an NPC's
              location, its factions and a faction's leader.
            </li>
            <li>
              If you delete a note from the vault, its entity goes to the trash
              on the next reindex.
            </li>
          </ul>
        ),
      },
      {
        id: "agents-what",
        title: "What it allows",
        modes: ["web", "desktop"],
        body: (
          <>
            <p>
              Rolboard can talk to AI assistants that support MCP: Claude
              (Desktop and Code), OpenCode, Codex and Antigravity. You can ask
              them to search your campaign, summarise a session or help you
              prepare the next one.
            </p>
            <p>
              They read everything, secrets included. They create and edit
              almost any record: loose notes, NPCs, quests, lore, items,
              locations, sessions and more. They never delete anything or
              reindex the vault.
            </p>
            <Callout
              kind="warning"
              title="Your AI provider receives what the assistant reads"
            >
              Whatever the assistant reads from your campaign travels to the AI
              service you use. If you don't want a secret to leave your machine,
              don't connect that client.
            </Callout>
          </>
        ),
      },
      {
        id: "agents-desktop",
        title: "From the desktop app",
        modes: ["desktop"],
        body: (
          <>
            <ol>
              <li>
                Open <em>App settings</em> and find the AI agents block.
              </li>
              <li>
                Turn on <em>Let AI agents connect</em>.
              </li>
              <li>
                Press <em>Connect</em> on the client you use. The ones you don't
                have show as <em>Not installed</em>.
              </li>
              <li>Restart the client so it reads the new configuration.</li>
            </ol>
            <p>
              The app has to be open while the assistant works. If you move or
              update it and its location changes, press <em>Reconnect</em>.
            </p>
          </>
        ),
      },
      {
        id: "agents-web",
        title: "From a server (web)",
        modes: ["web"],
        body: (
          <>
            <p>
              The assistant runs on your computer and reaches the server through{" "}
              <code>rolboard-mcp</code>, which you download from the
              repository's <em>Releases</em> page on GitHub.
            </p>
            <p>
              Then, in the campaign settings, open <em>Connect an AI agent</em>.
              It shows the command you run once to save the access code and the
              one for your client. If you change the campaign's code, run the
              first one again.
            </p>
          </>
        ),
      },
    ],
  },
};
