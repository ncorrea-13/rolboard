import { Callout, ForMode } from "../../components/HelpBlocks";
import type { BilingualPage } from "./shared";

export const datos: BilingualPage = {
  es: {
    id: "datos",
    title: "Tus datos",
    summary:
      "Dónde se guarda todo, cómo hacer copias y cómo usar otro dispositivo.",
    sections: [
      {
        id: "decidir",
        title: "Qué necesitas",
        body: (
          <>
            <p>Busca la fila que coincide con lo que quieres hacer.</p>
            <table>
              <thead>
                <tr>
                  <th>Quieres</th>
                  <th>Haces esto</th>
                  <th>Obtienes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Una copia de seguridad</td>
                  <td>
                    <ForMode
                      web="Copia el archivo de la base y la carpeta de imágenes."
                      desktop="Copia rolboard.db y la carpeta uploads/ de la carpeta de datos."
                      android="Usa la carpeta de sincronización."
                    />
                  </td>
                  <td>La campaña completa, lista para restaurarla tal cual.</td>
                </tr>
                <tr>
                  <td>Leer o seguir la campaña fuera de Rolboard</td>
                  <td>Exportar campaña, en los ajustes de la campaña.</td>
                  <td>Notas Markdown dentro de un ZIP.</td>
                </tr>
                <tr>
                  <td>Usar la campaña en otro dispositivo</td>
                  <td>
                    <ForMode
                      web="No hace falta: la campaña ya está en el servidor."
                      desktop="Elige la misma carpeta de sincronización en cada dispositivo."
                      android="Elige la misma carpeta de sincronización en cada dispositivo."
                    />
                  </td>
                  <td>
                    <ForMode
                      web="No aplica."
                      desktop="Una copia completa que tu herramienta de sincronización lleva a los demás."
                      android="Una copia completa que tu herramienta de sincronización lleva a los demás."
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </>
        ),
      },
      {
        id: "donde",
        title: "Dónde se guarda",
        body: (
          <ForMode
            web={
              <p>
                Todo vive en el servidor: una base SQLite con extensión{" "}
                <code>.db</code> y una carpeta <code>uploads/</code> con las
                imágenes. Tu vault de Obsidian se monta aparte, en solo lectura.
              </p>
            }
            desktop={
              <p>
                Todo queda en tu computadora, en la carpeta de datos de la app:{" "}
                <code>config.json</code>, <code>rolboard.db</code> y{" "}
                <code>uploads/</code>. En Linux es{" "}
                <code>~/.config/rolboard</code> y en Windows{" "}
                <code>%AppData%\rolboard</code>.
              </p>
            }
            android={
              <p>
                Todo queda en el almacenamiento privado de la app, dentro del
                teléfono. Android no deja ver esa carpeta desde afuera.
              </p>
            }
          />
        ),
      },
      {
        id: "copia",
        title: "Hacer una copia",
        body: (
          <ForMode
            web={
              <p>
                Guarda el archivo de la base y la carpeta <code>uploads/</code>.
                Viven en el volumen del servidor, así que sobreviven a las
                actualizaciones.
              </p>
            }
            desktop={
              <>
                <p>
                  Guarda <code>rolboard.db</code> y la carpeta{" "}
                  <code>uploads/</code>.
                </p>
                <p>
                  Cierra la app antes de copiar la base. Copiar un archivo de
                  SQLite mientras está abierto puede dejar una copia incompleta.
                </p>
              </>
            }
            android={
              <p>
                La copia es la carpeta de sincronización. Mientras esté
                configurada, la campaña queda guardada ahí.
              </p>
            }
          />
        ),
      },
      {
        id: "exportar",
        title: "Exportar la campaña",
        body: (
          <>
            <p>
              Exportar guarda una copia legible de la campaña en Markdown. Sirve
              para leerla o seguir trabajándola fuera de Rolboard, por ejemplo
              en Obsidian.
            </p>
            <p>
              En los ajustes de la campaña, elige <em>Exportar campaña</em>. Se
              descarga un ZIP con una nota por cada entidad, en carpetas como{" "}
              <code>NPC/</code> o <code>Sesiones/</code>, y las imágenes en{" "}
              <code>Imagenes/</code>. No incluye la papelera ni el código de
              acceso.
            </p>
            <p>
              Para restaurar la campaña completa, usa la copia de la base. Si
              vuelves a traer el ZIP como vault, se reconstruyen las carpetas
              NPC, Locaciones, Grupos, Sesiones, Jugadores, Arcos y Lore.
              Misiones, secretos, objetos y monedas no vuelven.
            </p>
          </>
        ),
      },
      {
        id: "acceso",
        title: "Acceso y seguridad",
        modes: ["web"],
        body: (
          <>
            <p>
              Hay dos niveles. La <strong>clave de admin</strong> de la
              instalación crea y administra campañas. El{" "}
              <strong>código de acceso</strong> de cada campaña es el que usas
              para entrar a ella desde el selector.
            </p>
            <p>
              Quien conozca el código ve y edita la campaña entera. Guárdalo
              como una contraseña.
            </p>
          </>
        ),
      },
      {
        id: "sincronizar",
        title: "Sincronizar dispositivos",
        modes: ["desktop", "android"],
        body: (
          <>
            <p>
              Sirve para usar las mismas campañas en varios dispositivos, uno a
              la vez. No sincroniza en tiempo real.
            </p>
            <p>
              En <em>Ajustes de la app</em>, elige una{" "}
              <em>Carpeta de sincronización</em> en cada dispositivo. Rolboard
              guarda ahí una copia de todas tus campañas y de sus imágenes. La
              carpeta la mantiene al día Syncthing, una nube o tú copiando los
              archivos.
            </p>
            <p>
              Rolboard trae la copia más nueva al abrir la app o al volver a
              ella. Guarda una copia después de cada cambio: en escritorio, 30
              segundos después del último cambio y al cerrar; en Android, al
              pasar la app a segundo plano.
            </p>
            <p>
              Cada dispositivo elige su propia carpeta. La ruta no se
              sincroniza.
            </p>
            <Callout kind="warning" title="Un dispositivo por vez">
              Si editas en dos dispositivos sin sincronizar entre medio, gana la
              última copia guardada. La otra queda en la carpeta como{" "}
              <code>rolboard.conflict.db</code>, para recuperarla a mano.
            </Callout>
          </>
        ),
      },
      {
        id: "actualizar",
        title: "Actualizaciones",
        body: (
          <ForMode
            web={
              <p>
                Para actualizar, descarga las imágenes nuevas y reinicia los
                contenedores. La base y las imágenes viven en un volumen, así
                que se conservan.
              </p>
            }
            desktop={
              <p>
                El selector de campañas avisa cuando hay una versión nueva.
                Descarga el instalador o el AppImage más reciente y úsalo en
                lugar del anterior. Tus campañas se conservan.
              </p>
            }
            android={
              <p>
                El selector de campañas avisa cuando hay una versión nueva.
                Descarga el APK más reciente e instálalo encima del anterior.
                Tus campañas se conservan.
              </p>
            }
          />
        ),
      },
    ],
  },
  en: {
    id: "data",
    title: "Your data",
    summary:
      "Where everything is kept, how to make copies and how to use another device.",
    sections: [
      {
        id: "decide",
        title: "What you need",
        body: (
          <>
            <p>Find the row that matches what you want to do.</p>
            <table>
              <thead>
                <tr>
                  <th>You want</th>
                  <th>Do this</th>
                  <th>You get</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>A backup</td>
                  <td>
                    <ForMode
                      web="Copy the database file and the images folder."
                      desktop="Copy rolboard.db and the uploads/ folder from the data folder."
                      android="Use the sync folder."
                    />
                  </td>
                  <td>The whole campaign, ready to restore as it was.</td>
                </tr>
                <tr>
                  <td>
                    To read or keep working on the campaign outside Rolboard
                  </td>
                  <td>Export campaign, in the campaign settings.</td>
                  <td>Markdown notes inside a ZIP.</td>
                </tr>
                <tr>
                  <td>To use the campaign on another device</td>
                  <td>
                    <ForMode
                      web="Not needed: the campaign already lives on the server."
                      desktop="Pick the same sync folder on each device."
                      android="Pick the same sync folder on each device."
                    />
                  </td>
                  <td>
                    <ForMode
                      web="No aplica."
                      desktop="A full copy that your sync tool carries to the other devices."
                      android="A full copy that your sync tool carries to the other devices."
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </>
        ),
      },
      {
        id: "where",
        title: "Where it is kept",
        body: (
          <ForMode
            web={
              <p>
                Everything lives on the server: a SQLite database file with the{" "}
                <code>.db</code> extension and an <code>uploads/</code> folder
                with the images. Your Obsidian vault is mounted separately,
                read-only.
              </p>
            }
            desktop={
              <p>
                Everything stays on your computer, in the app's data folder:{" "}
                <code>config.json</code>, <code>rolboard.db</code> and{" "}
                <code>uploads/</code>. On Linux it's{" "}
                <code>~/.config/rolboard</code> and on Windows{" "}
                <code>%AppData%\rolboard</code>.
              </p>
            }
            android={
              <p>
                Everything stays in the app's private storage, inside the phone.
                Android doesn't let you browse that folder from outside.
              </p>
            }
          />
        ),
      },
      {
        id: "copy",
        title: "Making a copy",
        body: (
          <ForMode
            web={
              <p>
                Save the database file and the <code>uploads/</code> folder.
                They live on the server volume, so they survive updates.
              </p>
            }
            desktop={
              <>
                <p>
                  Save <code>rolboard.db</code> and the <code>uploads/</code>{" "}
                  folder.
                </p>
                <p>
                  Close the app before copying the database. Copying a SQLite
                  file while it's open can leave an incomplete copy.
                </p>
              </>
            }
            android={
              <p>
                The copy is the sync folder. While it's set up, the campaign is
                saved there.
              </p>
            }
          />
        ),
      },
      {
        id: "export",
        title: "Exporting the campaign",
        body: (
          <>
            <p>
              Exporting saves a readable copy of the campaign in Markdown. Use
              it to read the campaign or keep working on it outside Rolboard,
              for example in Obsidian.
            </p>
            <p>
              In the campaign settings, choose <em>Export campaign</em>. It
              downloads a ZIP with one note per entity, in folders such as{" "}
              <code>NPC/</code> or <code>Sesiones/</code>, and the images in{" "}
              <code>Imagenes/</code>. It leaves out the trash and the access
              code.
            </p>
            <p>
              To restore the whole campaign, use the database copy. If you bring
              the ZIP back as a vault, the NPC, Locaciones, Grupos, Sesiones,
              Jugadores, Arcos and Lore folders are rebuilt. Quests, secrets,
              items and currencies don't come back.
            </p>
          </>
        ),
      },
      {
        id: "access",
        title: "Access and security",
        modes: ["web"],
        body: (
          <>
            <p>
              There are two levels. The installation's{" "}
              <strong>admin key</strong> creates and manages campaigns. Each
              campaign's <strong>access code</strong> is what you use to enter
              it from the selector.
            </p>
            <p>
              Anyone who knows the code can see and edit the whole campaign.
              Keep it like a password.
            </p>
          </>
        ),
      },
      {
        id: "sync",
        title: "Syncing devices",
        modes: ["desktop", "android"],
        body: (
          <>
            <p>
              It lets you use the same campaigns on several devices, one at a
              time. It doesn't sync in real time.
            </p>
            <p>
              In <em>App settings</em>, pick a <em>Sync folder</em> on each
              device. Rolboard keeps a copy of all your campaigns and their
              images there. Syncthing, a cloud drive, or you copying files by
              hand keeps that folder up to date.
            </p>
            <p>
              Rolboard picks up the newest copy when the app opens or comes back
              to the foreground. It saves a copy after each change: on desktop,
              30 seconds after the last change and on close; on Android, when
              the app goes to the background.
            </p>
            <p>Each device chooses its own folder. The path isn't synced.</p>
            <Callout kind="warning" title="One device at a time">
              If you edit on two devices without syncing in between, the last
              saved copy wins. The other one stays in the folder as{" "}
              <code>rolboard.conflict.db</code>, so you can recover it by hand.
            </Callout>
          </>
        ),
      },
      {
        id: "updates",
        title: "Updates",
        body: (
          <ForMode
            web={
              <p>
                To update, pull the new images and restart the containers. The
                database and the images live on a volume, so they're kept.
              </p>
            }
            desktop={
              <p>
                The campaign selector tells you when there's a new version.
                Download the latest installer or AppImage and use it in place of
                the old one. Your campaigns are kept.
              </p>
            }
            android={
              <p>
                The campaign selector tells you when there's a new version.
                Download the latest APK and install it over the old one. Your
                campaigns are kept.
              </p>
            }
          />
        ),
      },
    ],
  },
};
