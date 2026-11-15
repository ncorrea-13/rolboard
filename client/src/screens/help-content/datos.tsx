import { Callout, ForMode } from "../../components/HelpBlocks";
import type { BilingualPage } from "./shared";

export const datos: BilingualPage = {
  es: {
    id: "datos",
    title: "Tus datos",
    summary: "Dónde se guarda todo y cómo hacer copias.",
    sections: [
      {
        id: "donde",
        title: "Dónde se guardan",
        body: (
          <ForMode
            web={
              <>
                <p>
                  Todo vive en el servidor: una base SQLite (<code>.db</code>) y
                  una carpeta <code>uploads/</code> con las imágenes. Tu vault
                  de Obsidian se monta aparte y solo en lectura.
                </p>
                <p>
                  Para respaldar, guarda el archivo de la base y la carpeta de
                  imágenes.
                </p>
              </>
            }
            desktop={
              <>
                <p>
                  Todo queda en tu computadora, en la carpeta de datos de la
                  app: <code>config.json</code>, <code>rolboard.db</code> y{" "}
                  <code>uploads/</code>. En Linux es{" "}
                  <code>~/.config/rolboard</code> y en Windows{" "}
                  <code>%AppData%\rolboard</code>.
                </p>
                <p>
                  Para respaldar, guarda el <code>.db</code> y la carpeta de
                  imágenes. Para pasar una instalación de servidor, copia su
                  base y su carpeta de imágenes a esa carpeta de datos.
                </p>
              </>
            }
            android={
              <>
                <p>
                  Todo queda en el almacenamiento privado de la app, dentro del
                  teléfono. Android no deja ver esa carpeta desde afuera.
                </p>
                <p>
                  La forma de tener una copia es la{" "}
                  <strong>carpeta de sincronización</strong>: mientras esté
                  configurada, las campañas quedan guardadas ahí.
                </p>
              </>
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
              Exportar sirve para leer la campaña fuera de Rolboard, por ejemplo
              en Obsidian. No reemplaza un respaldo.
            </p>
            <p>
              En los ajustes de la campaña, elige <em>Exportar campaña</em>. Se
              descarga un ZIP con una nota Markdown por cada entidad, agrupada
              en carpetas como <code>NPC/</code> o <code>Sesiones/</code>, y las
              imágenes en <code>Imagenes/</code>.
            </p>
            <p>No incluye lo que está en la papelera.</p>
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
              Quien conozca el código ve y edita la campaña entera, así que
              guárdalo como una contraseña.
            </p>
          </>
        ),
      },
      {
        id: "sync",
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
                El selector de campañas te avisa cuando hay una versión nueva.
                Descarga el instalador o el AppImage más reciente y úsalo en
                lugar del anterior: tus campañas se conservan.
              </p>
            }
            android={
              <p>
                El selector de campañas te avisa cuando hay una versión nueva.
                Descarga el APK más reciente e instálalo encima del anterior:
                tus campañas se conservan.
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
    summary: "Where everything is stored and how to back it up.",
    sections: [
      {
        id: "where",
        title: "Where it's stored",
        body: (
          <ForMode
            web={
              <>
                <p>
                  Everything lives on the server: a SQLite database (
                  <code>.db</code>) and an <code>uploads/</code> folder with the
                  images. Your Obsidian vault is mounted separately and
                  read-only.
                </p>
                <p>To back up, keep the database file and the images folder.</p>
              </>
            }
            desktop={
              <>
                <p>
                  Everything stays on your computer, in the app's data folder:{" "}
                  <code>config.json</code>, <code>rolboard.db</code> and{" "}
                  <code>uploads/</code>. On Linux it's{" "}
                  <code>~/.config/rolboard</code> and on Windows{" "}
                  <code>%AppData%\rolboard</code>.
                </p>
                <p>
                  To back up, keep the <code>.db</code> and the images folder.
                  To move over a server installation, copy its database and its
                  images folder here.
                </p>
              </>
            }
            android={
              <>
                <p>
                  Everything stays in the app's private storage, inside the
                  phone. Android doesn't let you browse that folder from
                  outside.
                </p>
                <p>
                  The way to have a copy is the <strong>sync folder</strong>:
                  while it's configured, the campaigns are saved there.
                </p>
              </>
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
              Exporting lets you read the campaign outside Rolboard, for example
              in Obsidian. It doesn't replace a backup.
            </p>
            <p>
              In the campaign settings, choose <em>Export campaign</em>. It
              downloads a ZIP with one Markdown note per entity, grouped in
              folders such as <code>NPC/</code> or <code>Sesiones/</code>, and
              the images in <code>Imagenes/</code>.
            </p>
            <p>It leaves out whatever is in the trash.</p>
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
              Anyone who knows the code sees and edits the whole campaign, so
              keep it like a password.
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
                database and the images live in a volume, so they're kept.
              </p>
            }
            desktop={
              <p>
                The campaign selector tells you when there's a new version.
                Download the latest installer or AppImage and use it in place of
                the old one: your campaigns are kept.
              </p>
            }
            android={
              <p>
                The campaign selector tells you when there's a new version.
                Download the latest APK and install it over the previous one:
                your campaigns are kept.
              </p>
            }
          />
        ),
      },
    ],
  },
};
