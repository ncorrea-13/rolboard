import { Callout, ForMode } from "../../components/HelpBlocks";
import type { BilingualPage } from "./shared";

export const empezar: BilingualPage = {
  es: {
    id: "empezar",
    title: "Empezar",
    summary: "Qué es Rolboard y cómo armar tu primera campaña.",
    sections: [
      {
        id: "que-es",
        title: "Qué es Rolboard",
        body: (
          <>
            <p>
              Rolboard es un tablero para dirigir campañas de rol de mesa. Ahí
              guardas sesiones, arcos, personajes, NPCs, lugares, misiones y el
              combate.
            </p>
            <p>
              No reemplaza un VTT ni una ficha de personaje, y no trae reglas ni
              tira dados. El tracker de combate ordena los turnos y lleva la
              vida de cada combatiente.
            </p>
            <p>
              Si ya escribes tu campaña en Obsidian, Rolboard puede leer esas
              notas. Mira la página <em>Conectar con otras herramientas</em>.
            </p>
            <Callout kind="note" title="Tu versión">
              <ForMode
                web={
                  <>
                    Usas la <strong>versión de servidor</strong>. La campaña
                    vive en un servidor y entras desde el navegador con un
                    código de acceso.
                  </>
                }
                desktop={
                  <>
                    Usas la <strong>app de escritorio</strong>. Todo corre en tu
                    computadora, sin servidor, sin cuenta y sin internet.
                  </>
                }
                android={
                  <>
                    Usas la <strong>app de Android</strong>. Todo corre en tu
                    teléfono o tablet, sin servidor, sin cuenta y sin internet.
                  </>
                }
              />
            </Callout>
          </>
        ),
      },
      {
        id: "primeros-pasos",
        title: "Primeros pasos",
        body: (
          <>
            <ForMode
              web={
                <p>
                  En la pantalla inicial toca <em>Nueva campaña</em>. Te pide la
                  clave de admin de la instalación. Después, en <em>Ajustes</em>{" "}
                  de la barra lateral, pon un código de acceso. Con ese código
                  entras a la campaña desde el selector.
                </p>
              }
              desktop={
                <p>
                  En la pantalla inicial toca <em>Nueva campaña</em>. Todo queda
                  en tu computadora. No hace falta clave ni código de acceso.
                </p>
              }
              android={
                <p>
                  En la pantalla inicial toca <em>Nueva campaña</em>. Todo queda
                  en el teléfono. No hace falta clave ni código de acceso.
                </p>
              }
            />
            <ol>
              <li>Carga el primer arco.</li>
              <li>Suma a los jugadores.</li>
              <li>Planifica la primera sesión.</li>
            </ol>
            <p>El resto lo completas cuando lo necesites.</p>
          </>
        ),
      },
      {
        id: "pantalla",
        title: "Recorrido por la pantalla",
        body: (
          <>
            <p>
              La barra lateral tiene una sección por cada tipo de dato: Resumen,
              Arcos, Sesiones, NPCs, Jugadores, Ubicaciones, Facciones,
              Misiones, Encuentros, Temas sensibles, Mundo, Objetos, Secretos,
              Notas y Papelera.
            </p>
            <p>
              Arriba están la lupa de búsqueda, el botón para volver al selector
              de campañas y el ícono de esta ayuda. Abajo están los ajustes de
              la campaña y el idioma.
            </p>
            <p>
              El <strong>Resumen</strong> es la portada. Muestra el arco actual
              con su progreso, la última sesión, las misiones activas, el grupo
              con su HP y las notas pendientes de ubicar.
            </p>
          </>
        ),
      },
    ],
  },
  en: {
    id: "start",
    title: "Getting started",
    summary: "What Rolboard is and how to set up your first campaign.",
    sections: [
      {
        id: "what-is",
        title: "What Rolboard is",
        body: (
          <>
            <p>
              Rolboard is a board for running tabletop RPG campaigns. You keep
              sessions, arcs, characters, NPCs, places, quests and combat there.
            </p>
            <p>
              It doesn't replace a VTT or a character sheet, and it doesn't come
              with rules or roll dice. The combat tracker orders the turns and
              keeps each combatant's HP.
            </p>
            <p>
              If you already write your campaign in Obsidian, Rolboard can read
              those notes. See the page <em>Connecting other tools</em>.
            </p>
            <Callout kind="note" title="Your version">
              <ForMode
                web={
                  <>
                    You're using the <strong>server version</strong>. The
                    campaign lives on a server, and you enter from the browser
                    with an access code.
                  </>
                }
                desktop={
                  <>
                    You're using the <strong>desktop app</strong>. Everything
                    runs on your computer, with no server, no account and no
                    internet.
                  </>
                }
                android={
                  <>
                    You're using the <strong>Android app</strong>. Everything
                    runs on your phone or tablet, with no server, no account and
                    no internet.
                  </>
                }
              />
            </Callout>
          </>
        ),
      },
      {
        id: "start",
        title: "How to begin",
        body: (
          <>
            <ForMode
              web={
                <p>
                  On the start screen, tap <em>New campaign</em>. It asks for
                  the installation's admin key. Then, in <em>Settings</em> in
                  the sidebar, set an access code. You use that code to enter
                  the campaign from the selector.
                </p>
              }
              desktop={
                <p>
                  On the start screen, tap <em>New campaign</em>. Everything
                  stays on your computer. You don't need a key or an access
                  code.
                </p>
              }
              android={
                <p>
                  On the start screen, tap <em>New campaign</em>. Everything
                  stays on the phone. You don't need a key or an access code.
                </p>
              }
            />
            <ol>
              <li>Add the first arc.</li>
              <li>Add the players.</li>
              <li>Plan the first session.</li>
            </ol>
            <p>Fill in the rest when you need it.</p>
          </>
        ),
      },
      {
        id: "tour",
        title: "A tour of the screen",
        body: (
          <>
            <p>
              The sidebar has one section per type of data: Summary, Arcs,
              Sessions, NPCs, Players, Locations, Factions, Quests, Encounters,
              Sensitive topics, World, Items, Secrets, Notes and Trash.
            </p>
            <p>
              At the top are the search icon, the button to return to the
              campaign selector and the icon for this help. At the bottom are
              the campaign settings and the language.
            </p>
            <p>
              The <strong>Summary</strong> is the front page. It shows the
              current arc with its progress, the last session, the active
              quests, the group with its HP and the notes waiting to be placed.
            </p>
          </>
        ),
      },
    ],
  },
};
