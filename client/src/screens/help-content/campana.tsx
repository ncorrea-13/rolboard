import { Callout } from "../../components/HelpBlocks";
import type { BilingualPage } from "./shared";

export const campana: BilingualPage = {
  es: {
    id: "campana",
    title: "La campaña",
    summary: "Qué guarda cada sección y para qué sirve.",
    sections: [
      {
        id: "arcos-sesiones",
        title: "Arcos y sesiones",
        body: (
          <>
            <p>
              Un <strong>arco</strong> agrupa sesiones y tiene estado
              (planificado, en curso o cerrado). Los subarcos comparten el
              número del arco y el Resumen los cuenta como progreso. Cerrar un
              arco no borra sus sesiones.
            </p>
            <p>
              <strong>Sesiones</strong> muestra cada arco con su línea de
              tiempo. La pestaña <em>Oneshots</em> reúne las aventuras sueltas,
              que no pertenecen a la cronología principal y llevan su propia
              numeración.
            </p>
          </>
        ),
      },
      {
        id: "elenco",
        title: "NPCs y jugadores",
        body: (
          <>
            <p>
              Los <strong>NPCs</strong> se ven como una galería de figuras, con
              filtros por tipo y estado (vivo, muerto, desaparecido, pausado).
              Cada ficha guarda descripción, ubicación, inventario, atributos y
              relaciones con otros NPCs.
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
        id: "mundo",
        title: "Ubicaciones, facciones y mundo",
        body: (
          <ul>
            <li>
              <strong>Ubicaciones:</strong> forman un árbol (región, ciudad,
              sitio). Una ubicación puede tener una tienda con precios propios.
            </li>
            <li>
              <strong>Facciones:</strong> agrupan NPCs y personajes de
              jugadores, con su alineación, su líder y su descripción.
            </li>
            <li>
              <strong>Mundo:</strong> el <em>Lore</em> se ordena en categorías
              propias de la campaña y la <em>Línea de tiempo</em> admite varias
              líneas con fechas libres, como <code>Año 205</code>.
            </li>
          </ul>
        ),
      },
      {
        id: "misiones",
        title: "Misiones",
        body: (
          <p>
            Cada misión tiene gancho narrativo, notas privadas del DM, estado
            (activa, en pausa, completada o fallida) y prioridad de P1 a P3. La
            lista las agrupa por estado y puedes vincularles NPCs con un rol.
          </p>
        ),
      },
      {
        id: "objetos",
        title: "Objetos y monedas",
        body: (
          <>
            <p>
              El catálogo guarda categoría, rareza, peso y efecto de cada
              objeto. Un objeto puede tener precio en varias monedas, y una de
              ellas es la <strong>base</strong>: las demás se expresan en su
              valor.
            </p>
            <p>
              Los inventarios de NPCs y jugadores y las tiendas de las
              ubicaciones usan ese mismo catálogo. Si una tienda no define un
              precio, rige el del catálogo.
            </p>
          </>
        ),
      },
      {
        id: "secretos",
        title: "Secretos",
        body: (
          <p>
            Un secreto está <strong>oculto</strong> o <strong>revelado</strong>,
            apunta a un NPC, una ubicación o una entrada de lore, y registra qué
            NPCs lo conocen.
          </p>
        ),
      },
      {
        id: "notas",
        title: "Notas sueltas",
        body: (
          <p>
            Para ideas que aparecen a mitad de partida. Marca una nota como{" "}
            <em>Pendiente de ubicar</em> para que no se pierda: el filtro del
            mismo nombre las reúne y el Resumen cuenta cuántas hay. Cuando la
            pases a su lugar, toca <em>Marcar como ubicada</em>.
          </p>
        ),
      },
      {
        id: "tipos-de-npc",
        title: "Tipos de NPC y categorías de lore",
        body: (
          <p>
            Cada campaña tiene sus propios tipos de NPC (Humano, Spren,
            Monstruo…) y sus categorías de lore. Toca <strong>Tipos</strong> o{" "}
            <strong>Categorías</strong> en la lista correspondiente para
            agregar, renombrar, cambiar el color o borrar. Uno que alguna ficha
            usa no se puede borrar.
          </p>
        ),
      },
      {
        id: "wardails",
        title: "Temas sensibles",
        body: (
          <p>
            Son los temas que quieren cuidar en la mesa (violencia, duelo,
            abuso…). Los escribes una vez por campaña en la sección{" "}
            <em>Temas sensibles</em> de la barra lateral, con el botón{" "}
            <em>Editar</em>, y se muestran en cada sesión jugada para tenerlos
            presentes.
          </p>
        ),
      },
      {
        id: "papelera",
        title: "Papelera",
        body: (
          <p>
            Lo que envías a la papelera no se borra para siempre: aparece en la{" "}
            <strong>Papelera</strong> de la barra lateral, agrupado por tipo,
            con un botón <strong>Restaurar</strong>. Un arco con sesiones, una
            ubicación con NPCs o sub-ubicaciones y un NPC que es el spren de un
            personaje no se pueden enviar a la papelera hasta mover lo que
            depende de ellos. Para restaurar una sesión, su número tiene que
            estar libre y su arco no puede estar en la papelera.
          </p>
        ),
      },
    ],
  },
  en: {
    id: "campaign",
    title: "The campaign",
    summary: "What each section stores and what it's for.",
    sections: [
      {
        id: "arcs-sessions",
        title: "Arcs and sessions",
        body: (
          <>
            <p>
              An <strong>arc</strong> groups sessions and has a status (planned,
              in progress or closed). Subarcs share the arc's number and the
              Summary counts them as progress. Closing an arc doesn't delete its
              sessions.
            </p>
            <p>
              <strong>Sessions</strong> shows each arc on its own timeline. The{" "}
              <em>Oneshots</em> tab gathers standalone adventures that sit
              outside the main chronology and have their own numbering.
            </p>
          </>
        ),
      },
      {
        id: "cast",
        title: "NPCs and players",
        body: (
          <>
            <p>
              <strong>NPCs</strong> appear as a gallery of figures, with filters
              by type and status (alive, dead, missing, paused). Each sheet
              keeps a description, location, inventory, attributes and relations
              to other NPCs.
            </p>
            <p>
              <strong>Players</strong> have a sheet with HP, attributes and
              skills. HP stays in sync with the combat tracker.
            </p>
            <Callout kind="tip" title="Appears in">
              At the bottom of each sheet you see the sessions, quests and lore
              entries where that character shows up.
            </Callout>
          </>
        ),
      },
      {
        id: "world",
        title: "Locations, factions and world",
        body: (
          <ul>
            <li>
              <strong>Locations:</strong> they form a tree (region, city, site).
              A location can have a shop with its own prices.
            </li>
            <li>
              <strong>Factions:</strong> they group NPCs and player characters,
              with an alignment, a leader and a description.
            </li>
            <li>
              <strong>World:</strong> <em>Lore</em> is organised in per-campaign
              categories and the <em>Timeline</em> supports several lines with
              free-form dates such as <code>Year 205</code>.
            </li>
          </ul>
        ),
      },
      {
        id: "quests-guide",
        title: "Quests",
        body: (
          <p>
            Each quest has a narrative hook, private DM notes, a status (active,
            on hold, completed or failed) and a priority from P1 to P3. The list
            groups them by status and you can link NPCs to them with a role.
          </p>
        ),
      },
      {
        id: "items-guide",
        title: "Items and currencies",
        body: (
          <>
            <p>
              The catalog stores each item's category, rarity, weight and
              effect. An item can be priced in several currencies, and one of
              them is the <strong>base</strong>: the others are expressed
              against it.
            </p>
            <p>
              NPC and player inventories and location shops use that same
              catalog. If a shop doesn't set a price, the catalog price applies.
            </p>
          </>
        ),
      },
      {
        id: "secrets-guide",
        title: "Secrets",
        body: (
          <p>
            A secret is <strong>hidden</strong> or <strong>revealed</strong>,
            points to an NPC, a location or a lore entry, and records which NPCs
            know it.
          </p>
        ),
      },
      {
        id: "notes-guide",
        title: "Loose notes",
        body: (
          <p>
            For ideas that pop up mid-game. Mark a note <em>To be filed</em> so
            it doesn't get lost: the filter of the same name gathers them and
            the Summary counts how many there are. Once it has a home, press{" "}
            <em>Mark as filed</em>.
          </p>
        ),
      },
      {
        id: "npc-types",
        title: "NPC types and lore categories",
        body: (
          <p>
            Each campaign has its own NPC types (Human, Spren, Monster…) and its
            own lore categories. Tap <strong>Types</strong> or{" "}
            <strong>Categories</strong> in the matching list to add, rename,
            recolour or delete. One that a sheet uses can't be deleted.
          </p>
        ),
      },
      {
        id: "wardails",
        title: "Sensitive topics",
        body: (
          <p>
            These are the topics you want to be careful with at the table
            (violence, grief, abuse…). You write them once per campaign in the{" "}
            <em>Sensitive topics</em> section of the sidebar, with the{" "}
            <em>Edit</em> button, and they show on every played session to keep
            them in mind.
          </p>
        ),
      },
      {
        id: "trash",
        title: "Trash",
        body: (
          <p>
            What you move to the Trash isn't deleted for good: it appears in the
            sidebar's <strong>Trash</strong>, grouped by type, with a{" "}
            <strong>Restore</strong> button. An arc with sessions, a location
            with NPCs or sub-locations and an NPC that is a character's spren
            can't go to the Trash until you move what depends on them elsewhere.
            To restore a session, its number has to be free and its arc can't be
            in the Trash.
          </p>
        ),
      },
    ],
  },
};
