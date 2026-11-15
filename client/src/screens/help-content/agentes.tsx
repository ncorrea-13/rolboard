import { Callout } from "../../components/HelpBlocks";
import type { BilingualPage } from "./shared";

export const agentes: BilingualPage = {
  es: {
    id: "agentes",
    title: "Agentes de IA",
    summary: "Conecta Claude, OpenCode, Codex o Antigravity a tu campaña.",
    sections: [
      {
        id: "agentes-que-es",
        title: "Qué permite",
        modes: ["web", "desktop"],
        body: (
          <>
            <p>
              Rolboard puede hablar con asistentes de IA que soportan MCP:
              Claude (Desktop y Code), OpenCode, Codex y Antigravity. Con eso
              les puedes pedir que busquen en tu campaña, resuman una sesión o
              te ayuden a preparar la siguiente.
            </p>
            <p>
              Leen todo, secretos incluidos. Crean y editan casi cualquier ficha
              (notas sueltas, NPCs, misiones, lore, objetos, ubicaciones,
              sesiones y más). No borran nada ni reindexan el vault.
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
                Abre <em>Ajustes de la app</em> y busca la sección{" "}
                <em>Agentes de IA</em>.
              </li>
              <li>
                Activa <em>Permitir que agentes de IA se conecten</em>.
              </li>
              <li>
                Toca <em>Conectar</em> en el cliente que uses; los que no tienes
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
              <em>Conectar un agente de IA</em>: ahí están el comando que se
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
    id: "agents",
    title: "AI agents",
    summary: "Connect Claude, OpenCode, Codex or Antigravity to your campaign.",
    sections: [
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
              almost any record (loose notes, NPCs, quests, lore, items,
              locations, sessions and more). They never delete anything or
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
                Open <em>App settings</em> and find the <em>AI agents</em>{" "}
                section.
              </li>
              <li>
                Turn on <em>Let AI agents connect</em>.
              </li>
              <li>
                Press <em>Connect</em> on the client you use; the ones you don't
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
              Then, in the campaign settings, open <em>Connect an AI agent</em>:
              it shows the command you run once to save the access code and the
              one for your client. If you change the campaign's code, run the
              first one again.
            </p>
          </>
        ),
      },
    ],
  },
};
