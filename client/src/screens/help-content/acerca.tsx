import { Author } from "../../components/HelpBlocks";
import type { BilingualPage } from "./shared";

export const acerca: BilingualPage = {
  es: {
    id: "acerca",
    title: "Acerca de",
    summary: "Autoría y licencia.",
    sections: [
      {
        id: "creditos",
        title: "Créditos y licencia",
        body: (
          <>
            <p>
              Desarrollado por <Author />. Logos e íconos diseñados por{" "}
              <strong>Mateo Guareschi</strong>.
            </p>
            <p>
              Rolboard es software de código abierto distribuido bajo la
              licencia MIT. Los logos e íconos no están incluidos en esa
              licencia: son propiedad de su autor y se usan con su permiso.
            </p>
          </>
        ),
      },
    ],
  },
  en: {
    id: "about",
    title: "About",
    summary: "Authorship and licence.",
    sections: [
      {
        id: "credits",
        title: "Credits and licence",
        body: (
          <>
            <p>
              Developed by <Author />. Logos and icons designed by{" "}
              <strong>Mateo Guareschi</strong>.
            </p>
            <p>
              Rolboard is open-source software released under the MIT licence.
              The logos and icons aren't covered by that licence: they belong to
              their author and are used with permission.
            </p>
          </>
        ),
      },
    ],
  },
};
