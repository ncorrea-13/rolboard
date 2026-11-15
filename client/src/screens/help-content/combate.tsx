import { Callout } from "../../components/HelpBlocks";
import type { BilingualPage } from "./shared";

export const combate: BilingualPage = {
  es: {
    id: "combate",
    title: "Combate",
    summary: "Cómo se arma y se conduce un encuentro.",
    sections: [
      {
        id: "tracker",
        title: "El tracker, paso a paso",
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
                marcan a quién le toca; tilda el círculo cuando actuó.
              </li>
              <li>
                <strong>Aplica daño o curación</strong> escribiendo un valor y
                usando los botones <code>−</code> y <code>+</code>. La barra
                cambia de color y, con HP 0 o menos, la ficha queda como caída.
              </li>
              <li>
                Avanza con <strong>+1 ronda</strong> y cierra con{" "}
                <strong>Cerrar combate</strong> cuando termina. Un combate
                cerrado se puede reabrir.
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
        title: "Consejos",
        body: (
          <ul>
            <li>
              El HP de un personaje o NPC enlazado se sincroniza con su ficha:
              lo que pierde en el combate lo ves después en su página.
            </li>
            <li>
              Los combatientes sin fase quedan arriba, en su propia lista, hasta
              que los asignes.
            </li>
            <li>
              Un encuentro planificado sirve para dejar todo armado antes de la
              sesión.
            </li>
          </ul>
        ),
      },
    ],
  },
  en: {
    id: "combat",
    title: "Combat",
    summary: "How an encounter is set up and run.",
    sections: [
      {
        id: "tracker",
        title: "The tracker, step by step",
        body: (
          <>
            <ol>
              <li>
                <strong>Create the encounter</strong> with a name and,
                optionally, the session it belongs to.
              </li>
              <li>
                <strong>Add combatants:</strong> characters, NPCs or generic
                enemies, with their HP and initiative.
              </li>
              <li>
                <strong>Assign each one's phase,</strong> <em>fast</em> or{" "}
                <em>slow</em>. The board splits them into players and NPCs and
                orders them by initiative.
              </li>
              <li>
                <strong>Start the combat.</strong> The violet border and the
                diamond mark whose turn it is; tick the circle once they've
                acted.
              </li>
              <li>
                <strong>Apply damage or healing</strong> by typing a value and
                using the <code>−</code> and <code>+</code> buttons. The bar
                changes colour and, at 0 HP or less, the card is marked as down.
              </li>
              <li>
                Move on with <strong>+1 round</strong> and finish with{" "}
                <strong>Close combat</strong> when it's over. A closed combat
                can be reopened.
              </li>
            </ol>
            <Callout kind="note" title="Sheets">
              With <em>View sheet</em> you open the character's or NPC's full
              sheet without leaving the encounter. For generic enemies you can
              jot down attributes and skills on the spot.
            </Callout>
          </>
        ),
      },
      {
        id: "combat-tips",
        title: "Tips",
        body: (
          <ul>
            <li>
              A linked character's or NPC's HP syncs with its sheet: what they
              lose in combat shows up later on their page.
            </li>
            <li>
              Combatants without a phase sit on top, in their own list, until
              you assign them.
            </li>
            <li>
              A planned encounter lets you set everything up before the session.
            </li>
          </ul>
        ),
      },
    ],
  },
};
