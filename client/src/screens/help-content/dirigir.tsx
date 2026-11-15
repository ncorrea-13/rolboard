import { Callout } from "../../components/HelpBlocks";
import type { BilingualPage } from "./shared";

export const dirigir: BilingualPage = {
  es: {
    id: "dirigir",
    title: "Dirigir una sesión",
    summary:
      "Preparar, jugar y revisar una sesión, con el combate y las notas.",
    sections: [
      {
        id: "sesion",
        title: "Una sesión, paso a paso",
        body: (
          <ol>
            <li>
              <strong>Planifícala.</strong> Desde el Resumen o desde{" "}
              <em>Sesiones</em>, elige una fecha tentativa, escribe las notas de
              preparación y marca los NPCs y las misiones que esperas usar.
            </li>
            <li>
              <strong>Juégala.</strong> Abre la sesión, toca <em>Jugar</em> y
              confirma con <em>Confirmar como jugada</em>. Anota la fecha real y
              un resumen. Tus notas de preparación se conservan.
            </li>
            <li>
              <strong>Revísala después.</strong> La sesión queda en la línea de
              tiempo de su arco y aparece en la ficha de cada NPC y misión que
              usaste.
            </li>
          </ol>
        ),
      },
      {
        id: "combate",
        title: "El combate, paso a paso",
        body: (
          <>
            <ol>
              <li>
                <strong>Crea el encuentro</strong> con un nombre y, si quieres,
                la sesión a la que pertenece.
              </li>
              <li>
                <strong>Suma combatientes:</strong> personajes, NPCs o enemigos
                genéricos, con su HP e iniciativa.
              </li>
              <li>
                <strong>Asigna la fase</strong> de cada uno, <em>rápido</em> o{" "}
                <em>lento</em>. El tablero los separa en jugadores y NPCs, y los
                ordena por iniciativa.
              </li>
              <li>
                <strong>Inicia el combate.</strong> El borde violeta y el rombo
                marcan a quién le toca. Tilda el círculo cuando actuó.
              </li>
              <li>
                <strong>Aplica daño o curación</strong> escribiendo un valor y
                usando los botones <code>−</code> y <code>+</code>. La barra
                cambia de color. Con HP 0 o menos, la ficha queda caída.
              </li>
              <li>
                Avanza con <strong>+1 ronda</strong> y cierra con{" "}
                <strong>Cerrar combate</strong> al terminar. Un combate cerrado
                se puede reabrir.
              </li>
            </ol>
            <Callout kind="note" title="Fichas">
              Con <em>Ver ficha</em> abres la hoja completa del personaje o NPC
              sin salir del encuentro. En los enemigos genéricos puedes anotar
              atributos y habilidades en el momento.
            </Callout>
          </>
        ),
      },
      {
        id: "combate-consejos",
        title: "Consejos de combate",
        body: (
          <ul>
            <li>
              El HP de un personaje o NPC enlazado se sincroniza con su ficha.
              Lo que pierde en el combate lo ves después en su página.
            </li>
            <li>
              Los combatientes sin fase quedan arriba, en su propia lista, hasta
              que les asignes una.
            </li>
            <li>
              Un encuentro planificado sirve para dejar todo armado antes de la
              sesión.
            </li>
          </ul>
        ),
      },
      {
        id: "notas",
        title: "Notas sueltas",
        body: (
          <p>
            Usa las notas para las ideas que aparecen a mitad de partida. Marca
            una nota como <em>Pendiente de ubicar</em> para no perderla. El
            filtro del mismo nombre las reúne, y el Resumen cuenta cuántas hay.
            Cuando la pases a su lugar, toca <em>Marcar como ubicada</em>.
          </p>
        ),
      },
      {
        id: "temas",
        title: "Temas sensibles",
        body: (
          <p>
            Son los temas que quieren cuidar en la mesa, como violencia, duelo o
            abuso. Los escribes una vez por campaña en la sección{" "}
            <em>Temas sensibles</em>, con el botón <em>Editar</em>. Aparecen
            debajo del resumen de cada sesión jugada para tenerlos presentes.
          </p>
        ),
      },
    ],
  },
  en: {
    id: "run",
    title: "Running a session",
    summary: "Prepare, play and review a session, with combat and notes.",
    sections: [
      {
        id: "session",
        title: "A session, step by step",
        body: (
          <ol>
            <li>
              <strong>Plan it.</strong> From the Summary or from{" "}
              <em>Sessions</em>, pick a tentative date, write the prep notes and
              mark the NPCs and quests you expect to use.
            </li>
            <li>
              <strong>Play it.</strong> Open the session, tap <em>Play</em> and
              confirm with <em>Confirm as played</em>. Enter the real date and a
              summary. Your prep notes stay.
            </li>
            <li>
              <strong>Review it later.</strong> The session appears in its arc's
              timeline and in the page of every NPC and quest you used.
            </li>
          </ol>
        ),
      },
      {
        id: "combat",
        title: "Combat, step by step",
        body: (
          <>
            <ol>
              <li>
                <strong>Create the encounter</strong> with a name and, if you
                want, the session it belongs to.
              </li>
              <li>
                <strong>Add combatants:</strong> characters, NPCs or generic
                enemies, with their HP and initiative.
              </li>
              <li>
                <strong>Assign the phase</strong> of each one, <em>fast</em> or{" "}
                <em>slow</em>. The board splits them into players and NPCs, and
                sorts them by initiative.
              </li>
              <li>
                <strong>Start the combat.</strong> The purple border and the
                diamond show whose turn it is. Tick the circle when they act.
              </li>
              <li>
                <strong>Apply damage or healing</strong> by typing a value and
                using the <code>−</code> and <code>+</code> buttons. The bar
                changes color. At 0 HP or less, the sheet shows as down.
              </li>
              <li>
                Advance with <strong>+1 round</strong> and close with{" "}
                <strong>Close combat</strong> when it ends. A closed combat can
                be reopened.
              </li>
            </ol>
            <Callout kind="note" title="Sheets">
              <em>View sheet</em> opens the full character or NPC sheet without
              leaving the encounter. For generic enemies, you can note
              attributes and skills on the spot.
            </Callout>
          </>
        ),
      },
      {
        id: "combat-tips",
        title: "Combat tips",
        body: (
          <ul>
            <li>
              The HP of a linked character or NPC syncs with its sheet. What it
              loses in combat shows later on its page.
            </li>
            <li>
              Combatants without a phase stay at the top, in their own list,
              until you assign one.
            </li>
            <li>
              A planned encounter lets you set everything up before the session.
            </li>
          </ul>
        ),
      },
      {
        id: "notes",
        title: "Loose notes",
        body: (
          <p>
            Use notes for ideas that come up mid-game. Mark a note as{" "}
            <em>To be filed</em> so it doesn't get lost. The filter with the
            same name collects them, and the Summary counts how many there are.
            When you move it to its place, tap <em>Mark as filed</em>.
          </p>
        ),
      },
      {
        id: "sensitive",
        title: "Sensitive topics",
        body: (
          <p>
            These are the topics the table wants to handle with care, such as
            violence, grief or abuse. You write them once per campaign in the{" "}
            <em>Sensitive topics</em> section, with the <em>Edit</em> button.
            They appear below the summary of each played session to keep them in
            mind.
          </p>
        ),
      },
    ],
  },
};
