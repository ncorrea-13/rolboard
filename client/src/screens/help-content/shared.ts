import type { ReactNode } from "react";
import type { AppMode } from "../../lib/appMode";

export interface HelpSection {
  id: string;
  title: string;
  body: ReactNode;
  modes?: AppMode[];
}

export interface HelpPage {
  id: string;
  title: string;
  summary: string;
  sections: HelpSection[];
}

export interface BilingualPage {
  es: HelpPage;
  en: HelpPage;
}

export const ES_CALLOUT = `> [!NOTE]
> Una nota informativa.

> [!WARNING] Título propio
> Algo que no hay que olvidar.`;

export const EN_CALLOUT = `> [!NOTE]
> An informative note.

> [!WARNING] Custom title
> Something not to forget.`;

export const ES_TABLE = `| Época | Hecho |
| --- | --- |
| Año 0 | Se enciende el faro |
| Año 120 | Desaparece el primer farero |`;

export const EN_TABLE = `| Era | Event |
| --- | --- |
| Year 0 | The lighthouse is lit |
| Year 120 | The first keeper vanishes |`;
