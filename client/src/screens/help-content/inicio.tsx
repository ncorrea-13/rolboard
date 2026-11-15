import { Callout, ForMode } from "../../components/HelpBlocks";
import type { BilingualPage } from "./shared";

export const inicio: BilingualPage = {
  es: {
    id: "inicio",
    title: "Primeros pasos",
    summary: "Qué es Rolboard, cómo empezar y cómo se juega una sesión.",
    sections: [
      {
        id: "que-es",
        title: "Qué es Rolboard",
        body: (
          <>
            <p>
              Rolboard es un tablero para dirigir campañas de rol de mesa:
              sesiones, arcos, jugadores, NPCs, ubicaciones, facciones, misiones
              y un tracker de combate. Funciona en el navegador, como app de
              escritorio y en Android.
            </p>
            <p>
              Rolboard organiza la narrativa. No reemplaza a un VTT ni a una
              ficha de personaje, no trae reglas cargadas ni resuelve tiradas.
              El tracker de combate solo ordena los turnos y lleva la vida de
              cada uno.
            </p>
            <p>
              Es una herramienta para quien dirige. Nació para salir de Obsidian
              y manejar la campaña más rápido, pero convive con tu vault: lee
              sus notas y te deja volver a ellas desde cada ficha.
            </p>
            <Callout kind="note" title="Tu versión">
              <ForMode
                web={
                  <>
                    Estás usando la <strong>versión de servidor</strong>: la
                    campaña vive en un servidor y se entra desde el navegador
                    con un código de acceso.
                  </>
                }
                desktop={
                  <>
                    Estás usando la <strong>app de escritorio</strong>: todo
                    corre en tu computadora, sin servidor, sin cuenta y sin
                    internet.
                  </>
                }
                android={
                  <>
                    Estás usando la <strong>app de Android</strong>: todo corre
                    en tu teléfono o tablet, sin servidor, sin cuenta y sin
                    internet.
                  </>
                }
              />
            </Callout>
          </>
        ),
      },
      {
        id: "empezar",
        title: "Cómo empezar",
        body: (
          <>
            <ForMode
              web={
                <>
                  <p>
                    En la pantalla inicial elige <em>Nueva campaña</em> (te pide
                    la clave de admin de la instalación). Después, en el botón
                    de ajustes de la barra lateral, pon un{" "}
                    <strong>código de acceso</strong>: con ese código entras a
                    la campaña desde el selector (más en{" "}
                    <em>Acceso y seguridad</em>).
                  </p>
                </>
              }
              desktop={
                <>
                  <p>
                    En la pantalla inicial elige <em>Nueva campaña</em>. Todo
                    queda guardado en tu computadora y no hace falta clave ni
                    código de acceso.
                  </p>
                  <p>
                    Si usas Obsidian, mira la página <em>Obsidian</em>. Para
                    usar las mismas campañas en otro dispositivo, mira{" "}
                    <em>Tus datos</em>.
                  </p>
                </>
              }
              android={
                <>
                  <p>
                    En la pantalla inicial elige <em>Nueva campaña</em>. Todo
                    queda guardado en el teléfono y no hace falta clave ni
                    código de acceso.
                  </p>
                  <p>
                    Si usas Obsidian, mira la página <em>Obsidian</em>. Para
                    llevar las campañas a otro dispositivo, mira{" "}
                    <em>Tus datos</em>.
                  </p>
                </>
              }
            />
            <p>
              Después de crear la campaña, lo más corto es: cargar el primer
              arco, sumar a los jugadores y planificar la primera sesión. El
              resto lo completas cuando lo necesites.
            </p>
          </>
        ),
      },
      {
        id: "recorrido",
        title: "Recorrido por la pantalla",
        body: (
          <>
            <p>
              A la izquierda está la barra lateral con todas las secciones.
              Arriba tiene la lupa de búsqueda, el botón para volver al selector
              de campañas y el ícono de esta ayuda.{" "}
              <ForMode
                web="Abajo, los ajustes de la campaña, el idioma y, si entraste como admin, el botón para cerrar sesión."
                desktop="Abajo, los ajustes de la campaña y el idioma."
              />
            </p>
            <p>
              El <strong>Resumen</strong> es la portada de la campaña:
            </p>
            <ul>
              <li>
                El <strong>arco actual</strong>, con su progreso (subarcos
                cerrados o sesiones jugadas).
              </li>
              <li>
                La <strong>última sesión</strong> y cuánto hace que se jugó.
              </li>
              <li>
                Las <strong>misiones activas</strong>, el <strong>grupo</strong>{" "}
                con su HP, las <strong>notas pendientes</strong>, el lore
                reciente y los oneshots.
              </li>
              <li>
                Los contadores de cada sección, que llevan a su lista al tocar.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "sesion",
        title: "Una sesión, paso a paso",
        body: (
          <ol>
            <li>
              <strong>Planifícala:</strong> desde el Resumen o desde{" "}
              <em>Sesiones</em>, elige una fecha tentativa, escribe las notas de
              preparación y marca los NPCs y las misiones que esperas usar.
            </li>
            <li>
              <strong>Juégala:</strong> ábrela, toca <em>Jugar</em> y confirma
              con <em>Confirmar como jugada</em>. Anotas la fecha real y un
              resumen; tus notas de preparación se conservan. Debajo del resumen
              ves los temas sensibles para tenerlos presentes.
            </li>
            <li>
              <strong>Consúltala después:</strong> la sesión queda en la línea
              de tiempo de su arco y aparece en la ficha de cada NPC y misión
              que usaste.
            </li>
          </ol>
        ),
      },
    ],
  },
  en: {
    id: "start",
    title: "Getting started",
    summary: "What Rolboard is, how to begin and how a session plays out.",
    sections: [
      {
        id: "what-is",
        title: "What Rolboard is",
        body: (
          <>
            <p>
              Rolboard is a dashboard for running tabletop RPG campaigns:
              sessions, arcs, players, NPCs, locations, factions, quests and a
              combat tracker. It runs in the browser, as a desktop app and on
              Android.
            </p>
            <p>
              Rolboard organises the story. It doesn't replace a VTT or a
              character sheet, ships no rules and doesn't resolve rolls. The
              combat tracker only orders turns and keeps everyone's HP.
            </p>
            <p>
              It's a tool for whoever runs the game. It started as a way out of
              Obsidian to manage the campaign faster, but it lives alongside
              your vault: it reads its notes and lets you jump back to them from
              each sheet.
            </p>
            <Callout kind="note" title="Your version">
              <ForMode
                web={
                  <>
                    You're using the <strong>server version</strong>: the
                    campaign lives on a server and you get in from the browser
                    with an access code.
                  </>
                }
                desktop={
                  <>
                    You're using the <strong>desktop app</strong>: everything
                    runs on your computer, with no server, no account and no
                    internet.
                  </>
                }
                android={
                  <>
                    You're using the <strong>Android app</strong>: everything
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
                <>
                  <p>
                    On the first screen pick <em>New campaign</em> (it asks for
                    the installation's admin key). Then, in the sidebar's
                    settings button, set an <strong>access code</strong>: that
                    code is how you enter the campaign from the selector (more
                    in <em>Access and security</em>).
                  </p>
                </>
              }
              desktop={
                <>
                  <p>
                    On the first screen pick <em>New campaign</em>. Everything
                    is saved on your computer and no key or access code is
                    needed.
                  </p>
                  <p>
                    If you use Obsidian, see the <em>Obsidian</em> page. To use
                    the same campaigns on another device, see <em>Your data</em>
                    .
                  </p>
                </>
              }
              android={
                <>
                  <p>
                    On the first screen pick <em>New campaign</em>. Everything
                    is saved on the phone and no key or access code is needed.
                  </p>
                  <p>
                    If you use Obsidian, see the <em>Obsidian</em> page. To take
                    the campaigns to another device, see <em>Your data</em>.
                  </p>
                </>
              }
            />
            <p>
              Once the campaign exists, the shortest path is: add the first arc,
              add the players and plan the first session. You fill in the rest
              as you need it.
            </p>
          </>
        ),
      },
      {
        id: "tour",
        title: "A tour of the screen",
        body: (
          <>
            <p>
              On the left is the sidebar with every section. At the top it has
              the search magnifier, the button back to the campaign selector and
              the icon for this help.{" "}
              <ForMode
                web="At the bottom, the campaign settings, the language and, if you signed in as admin, the sign-out button."
                desktop="At the bottom, the campaign settings and the language."
              />
            </p>
            <p>
              The <strong>Summary</strong> is the campaign's front page:
            </p>
            <ul>
              <li>
                The <strong>current arc</strong>, with its progress (closed
                subarcs or sessions played).
              </li>
              <li>
                The <strong>last session</strong> and how long ago it was
                played.
              </li>
              <li>
                Active <strong>quests</strong>, the <strong>party</strong> with
                its HP, <strong>pending notes</strong>, recent lore and
                oneshots.
              </li>
              <li>
                A counter per section, which takes you to its list when you tap
                it.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "session",
        title: "A session, step by step",
        body: (
          <ol>
            <li>
              <strong>Plan it:</strong> from the Summary or from{" "}
              <em>Sessions</em>, pick a tentative date, write the prep notes and
              tick the NPCs and quests you expect to use.
            </li>
            <li>
              <strong>Play it:</strong> open it, press <em>Play</em> and confirm
              with <em>Confirm as played</em>. You add the real date and a
              recap; your prep notes are kept. Below the recap you see the
              sensitive topics, to keep them in mind.
            </li>
            <li>
              <strong>Look it up later:</strong> the session stays on its arc's
              timeline and shows up on the sheet of every NPC and quest you
              used.
            </li>
          </ol>
        ),
      },
    ],
  },
};
