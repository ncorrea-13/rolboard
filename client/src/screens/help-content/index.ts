import type { Lang } from "../../lib/i18n";
import type { HelpPage } from "./shared";
import { empezar } from "./empezar";
import { dirigir } from "./dirigir";
import { armar } from "./armar";
import { escribir } from "./escribir";
import { datos } from "./datos";
import { conectar } from "./conectar";
import { acerca } from "./acerca";

export type { HelpPage, HelpSection } from "./shared";

export const helpContent: Record<Lang, HelpPage[]> = {
  es: [
    empezar.es,
    dirigir.es,
    armar.es,
    escribir.es,
    datos.es,
    conectar.es,
    acerca.es,
  ],
  en: [
    empezar.en,
    dirigir.en,
    armar.en,
    escribir.en,
    datos.en,
    conectar.en,
    acerca.en,
  ],
};
