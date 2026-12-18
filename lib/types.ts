export type Lang = "tr" | "en";
export type Author = "both" | "hale" | "omer";
export type Mode = "all" | Author;
export type FigName =
  | "blocks" | "vault" | "crowd" | "layers" | "house" | "wave" | "orbit" | "shelf"
  | "chain" | "net" | "bulb" | "invite" | "hunter";

export type L10n = Record<Lang, string>;
export type L10nList = Record<Lang, string[]>;

export interface Project {
  id: string;
  name: string;
  by: Author;
  /** Hale has not yet confirmed the author. Shows "[onayla]" beside the name. */
  confirm?: boolean;
  featured?: boolean;
  /** First place at a hackathon: the panel gets a crown. */
  winner?: boolean;
  fig: FigName;
  text: L10n;
  stack: string[];
  /** Missing value: leave it out and the page prints "[durum]" / "[status]". */
  status?: L10n;
  /** Missing value: leave it out and the page prints "[yıl]" / "[year]". */
  year?: string;
  contract?: string;
  /**
   * A real URL shows a link. "[url]" prints a plain-text note, never a button.
   * Leave a key out when the link does not exist.
   */
  links?: { demo?: string; github?: string; contract?: string; video?: string };
  /** Caption under the 3D figure on the project page. */
  note?: L10nList;
  problem?: L10n;
  built?: L10nList;
  /** Path under /public, e.g. "/shots/harta.png". */
  shot?: string;
}

export interface PersonLink { name: string; url: string }
