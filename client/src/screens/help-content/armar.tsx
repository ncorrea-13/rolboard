import { Callout } from "../../components/HelpBlocks";
import type { BilingualPage } from "./shared";

export const armar: BilingualPage = {
  es: {
    id: "armar",
    title: "Armar el mundo",
    summary: "Qué guarda cada parte de la campaña y dónde encontrarla.",
    sections: [
      {
        id: "que-guarda",
        title: "Qué guarda cada sección",
        body: (
          <>
            <p>
              Cada tipo de dato tiene su sección. Esta tabla dice dónde está
              cada cosa y qué trae.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Quieres guardar</th>
                  <th>Dónde está</th>
                  <th>Qué trae</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Arcos y sesiones</td>
                  <td>Arcos, Sesiones</td>
                  <td>
                    Estado del arco, subarcos, línea de tiempo y sesiones
                    jugadas.
                  </td>
                </tr>
                <tr>
                  <td>Personajes de jugadores</td>
                  <td>Jugadores</td>
                  <td>
                    HP, atributos, habilidades y en qué sesiones aparecen.
                  </td>
                </tr>
                <tr>
                  <td>Personajes no jugadores</td>
                  <td>NPCs</td>
                  <td>Descripción, tipo, estado, inventario y relaciones.</td>
                </tr>
                <tr>
                  <td>Lugares</td>
                  <td>Ubicaciones</td>
                  <td>
                    Un árbol de región, ciudad y sitio. Puede tener tienda con
                    precios.
                  </td>
                </tr>
                <tr>
                  <td>Grupos</td>
                  <td>Facciones</td>
                  <td>Alineación, líder y miembros.</td>
                </tr>
                <tr>
                  <td>Hilos de trama</td>
                  <td>Misiones</td>
                  <td>Gancho narrativo, notas privadas, estado y prioridad.</td>
                </tr>
                <tr>
                  <td>Objetos y monedas</td>
                  <td>Objetos, Monedas</td>
                  <td>Categoría, rareza, peso, efecto y precio.</td>
                </tr>
                <tr>
                  <td>Lo oculto</td>
                  <td>Secretos</td>
                  <td>
                    Si está oculto o revelado, a quién apunta y quién lo conoce.
                  </td>
                </tr>
                <tr>
                  <td>Ideas sueltas</td>
                  <td>Notas</td>
                  <td>Texto para ubicar después.</td>
                </tr>
                <tr>
                  <td>Historia del mundo</td>
                  <td>Mundo</td>
                  <td>
                    Lore por categoría y línea de tiempo con fechas libres.
                  </td>
                </tr>
              </tbody>
            </table>
          </>
        ),
      },
      {
        id: "arcos-sesiones",
        title: "Arcos y sesiones",
        body: (
          <>
            <p>
              Un <strong>arco</strong> agrupa sesiones y tiene un estado:
              planificado, en curso o cerrado. Los subarcos comparten el número
              del arco, y el Resumen los cuenta como progreso. Cerrar un arco no
              borra sus sesiones.
            </p>
            <p>
              <strong>Sesiones</strong> muestra cada arco con su línea de
              tiempo. La pestaña <em>Oneshots</em> reúne las aventuras sueltas.
              No pertenecen a la cronología principal y tienen su propia
              numeración.
            </p>
          </>
        ),
      },
      {
        id: "elenco",
        title: "Personajes y NPCs",
        body: (
          <>
            <p>
              Los <strong>NPCs</strong> se ven en una galería con filtros por
              tipo y estado: vivo, muerto, desaparecido o pausado. Cada ficha
              guarda la descripción, la ubicación, el inventario, los atributos
              y las relaciones con otros NPCs.
            </p>
            <p>
              Los <strong>jugadores</strong> tienen ficha con HP, atributos y
              habilidades. El HP se mantiene sincronizado con el tracker de
              combate.
            </p>
            <Callout kind="tip" title="Aparece en">
              Al final de cada ficha ves en qué sesiones, misiones y entradas de
              lore figura ese personaje.
            </Callout>
          </>
        ),
      },
      {
        id: "lugares-facciones",
        title: "Lugares y facciones",
        body: (
          <ul>
            <li>
              <strong>Ubicaciones:</strong> forman un árbol de región, ciudad y
              sitio. Una ubicación puede tener tienda, con precios propios.
            </li>
            <li>
              <strong>Facciones:</strong> agrupan NPCs y personajes de
              jugadores. Cada una tiene alineación, líder y descripción.
            </li>
          </ul>
        ),
      },
      {
        id: "misiones-objetos",
        title: "Misiones, objetos y secretos",
        body: (
          <>
            <p>
              Cada misión tiene un gancho narrativo, notas privadas, un estado
              (activa, en pausa, completada o fallida) y una prioridad de P1 a
              P3. La lista las agrupa por estado, y puedes vincularles NPCs con
              un rol.
            </p>
            <p>
              El catálogo de objetos guarda la categoría, la rareza, el peso y
              el efecto. Un objeto puede tener precio en varias monedas. Una de
              ellas es la <strong>base</strong>, y las demás se expresan en su
              valor. Los inventarios y las tiendas usan ese mismo catálogo. Si
              una tienda no define un precio, rige el del catálogo.
            </p>
            <p>
              Un secreto está <strong>oculto</strong> o{" "}
              <strong>revelado</strong>, apunta a un NPC, una ubicación o una
              entrada de lore, y registra qué NPCs lo conocen.
            </p>
          </>
        ),
      },
      {
        id: "tipos-lore",
        title: "Tipos de NPC y categorías de lore",
        body: (
          <p>
            Cada campaña tiene sus propios tipos de NPC, como Humano, Spren o
            Monstruo, y sus categorías de lore. Toca <strong>Tipos</strong> o{" "}
            <strong>Categorías</strong> en la lista correspondiente para
            agregar, renombrar, cambiar el color o borrar. Un tipo que alguna
            ficha usa no se puede borrar.
          </p>
        ),
      },
      {
        id: "papelera",
        title: "Papelera",
        body: (
          <p>
            Enviar algo a la papelera no lo borra para siempre. Aparece en{" "}
            <strong>Papelera</strong>, agrupado por tipo, con un botón{" "}
            <strong>Restaurar</strong>. Algunas cosas no se pueden enviar
            mientras otras dependen de ellas: un arco con sesiones, una
            ubicación con NPCs o sub-ubicaciones, o un NPC que es el spren de un
            personaje. Para restaurar una sesión, su número debe estar libre y
            su arco no puede estar en la papelera.
          </p>
        ),
      },
    ],
  },
  en: {
    id: "build-world",
    title: "Building the world",
    summary: "What each part of the campaign keeps and where to find it.",
    sections: [
      {
        id: "what-it-keeps",
        title: "What each section keeps",
        body: (
          <>
            <p>
              Each type of data has its own section. This table shows where each
              thing lives and what it holds.
            </p>
            <table>
              <thead>
                <tr>
                  <th>You want to keep</th>
                  <th>Where it is</th>
                  <th>What it holds</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Arcs and sessions</td>
                  <td>Arcs, Sessions</td>
                  <td>Arc status, subarcs, timeline and played sessions.</td>
                </tr>
                <tr>
                  <td>Player characters</td>
                  <td>Players</td>
                  <td>
                    HP, attributes, skills and the sessions they appear in.
                  </td>
                </tr>
                <tr>
                  <td>Non-player characters</td>
                  <td>NPCs</td>
                  <td>
                    Description, type, status, inventory and relationships.
                  </td>
                </tr>
                <tr>
                  <td>Places</td>
                  <td>Locations</td>
                  <td>
                    A tree of region, city and site. It can have a shop with
                    prices.
                  </td>
                </tr>
                <tr>
                  <td>Groups</td>
                  <td>Factions</td>
                  <td>Alignment, leader and members.</td>
                </tr>
                <tr>
                  <td>Plot threads</td>
                  <td>Quests</td>
                  <td>Narrative hook, private notes, status and priority.</td>
                </tr>
                <tr>
                  <td>Items and currencies</td>
                  <td>Items, Currencies</td>
                  <td>Category, rarity, weight, effect and price.</td>
                </tr>
                <tr>
                  <td>What is hidden</td>
                  <td>Secrets</td>
                  <td>
                    Whether it is hidden or revealed, who it points to and who
                    knows it.
                  </td>
                </tr>
                <tr>
                  <td>Loose ideas</td>
                  <td>Notes</td>
                  <td>Text to place later.</td>
                </tr>
                <tr>
                  <td>World history</td>
                  <td>World</td>
                  <td>Lore by category and a timeline with free dates.</td>
                </tr>
              </tbody>
            </table>
          </>
        ),
      },
      {
        id: "arcs-sessions",
        title: "Arcs and sessions",
        body: (
          <>
            <p>
              An <strong>arc</strong> groups sessions and has a status: planned,
              in progress or closed. Subarcs share their arc's number, and the
              Summary counts them as progress. Closing an arc doesn't delete its
              sessions.
            </p>
            <p>
              <strong>Sessions</strong> shows each arc with its timeline. The{" "}
              <em>Oneshots</em> tab collects standalone adventures. They don't
              belong to the main chronology, and they have their own numbering.
            </p>
          </>
        ),
      },
      {
        id: "cast",
        title: "Characters and NPCs",
        body: (
          <>
            <p>
              <strong>NPCs</strong> appear in a gallery with filters by type and
              status: alive, dead, missing or paused. Each sheet keeps the
              description, the location, the inventory, the attributes and the
              relationships with other NPCs.
            </p>
            <p>
              <strong>Players</strong> have a sheet with HP, attributes and
              skills. The HP stays in sync with the combat tracker.
            </p>
            <Callout kind="tip" title="Appears in">
              At the bottom of each sheet you see the sessions, quests and lore
              entries that character appears in.
            </Callout>
          </>
        ),
      },
      {
        id: "places-factions",
        title: "Places and factions",
        body: (
          <ul>
            <li>
              <strong>Locations:</strong> form a tree of region, city and site.
              A location can have a shop with its own prices.
            </li>
            <li>
              <strong>Factions:</strong> group NPCs and player characters. Each
              one has an alignment, a leader and a description.
            </li>
          </ul>
        ),
      },
      {
        id: "quests-items-secrets",
        title: "Quests, items and secrets",
        body: (
          <>
            <p>
              Each quest has a narrative hook, private notes, a status (active,
              paused, completed or failed) and a priority from P1 to P3. The
              list groups them by status, and you can link NPCs to them with a
              role.
            </p>
            <p>
              The item catalog keeps the category, rarity, weight and effect. An
              item can have a price in several currencies. One of them is the{" "}
              <strong>base</strong>, and the others are expressed in its value.
              Inventories and shops use the same catalog. If a shop doesn't set
              a price, the catalog price applies.
            </p>
            <p>
              A secret is <strong>hidden</strong> or <strong>revealed</strong>,
              points to an NPC, a location or a lore entry, and records which
              NPCs know it.
            </p>
          </>
        ),
      },
      {
        id: "types-lore",
        title: "NPC types and lore categories",
        body: (
          <p>
            Each campaign has its own NPC types, such as Human, Spren or
            Monster, and its own lore categories. Tap <strong>Types</strong> or{" "}
            <strong>Categories</strong> in the matching list to add, rename,
            recolor or delete. A type that a sheet uses can't be deleted.
          </p>
        ),
      },
      {
        id: "trash",
        title: "Trash",
        body: (
          <p>
            Sending something to the trash doesn't delete it for good. It
            appears in <strong>Trash</strong>, grouped by type, with a{" "}
            <strong>Restore</strong> button. Some things can't go to the trash
            while others depend on them: an arc with sessions, a location with
            NPCs or sub-locations, or an NPC that is a character's spren. To
            restore a session, its number must be free and its arc can't be in
            the trash.
          </p>
        ),
      },
    ],
  },
};
