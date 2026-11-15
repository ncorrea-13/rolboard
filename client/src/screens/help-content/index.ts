import type { Lang } from "../../lib/i18n";
import type { HelpPage } from "./shared";
import { inicio } from "./inicio";
import { campana } from "./campana";
import { combate } from "./combate";
import { herramientas } from "./herramientas";
import { obsidian } from "./obsidian";
import { datos } from "./datos";
import { agentes } from "./agentes";
import { acerca } from "./acerca";

export type { HelpPage, HelpSection } from "./shared";

export const helpContent: Record<Lang, HelpPage[]> = {
  es: [
    inicio.es,
    campana.es,
    combate.es,
    herramientas.es,
    obsidian.es,
    datos.es,
    agentes.es,
    acerca.es,
  ],
  en: [
    inicio.en,
    campana.en,
    combate.en,
    herramientas.en,
    obsidian.en,
    datos.en,
    agentes.en,
    acerca.en,
  ],
};
