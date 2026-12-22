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
  featured?: boolean;
  /** First place at a hackathon: the panel gets a crown. */
  winner?: boolean;
  fig: FigName;
  /** Animated preview under /public. When set, the cards show it instead of the 3D figure. */
  gif?: string;
  text: L10n;
  /** Missing or empty: the stack is not shown. */
  stack?: string[];
  /** Missing value: leave it out and the page shows no status. */
  status?: L10n;
  /** Missing value: leave it out and the page shows no year. */
  year?: string;
  /** Missing value: leave it out and no contract is shown. */
  contract?: string;
  /**
   * A real URL shows a link. Leave a key out when the link does not exist:
   * no button and no note is shown. Leave `links` out when there are none.
   */
  links?: { demo?: string; github?: string; contract?: string; video?: string };
  /** Caption under the 3D figure on the project page. */
  note?: L10nList;
  /** Missing: the "problem" row is hidden. */
  problem?: L10n;
  /** Missing: the "what we built" row is hidden. */
  built?: L10nList;
  /** Path under /public, e.g. "/shots/harta.png". Missing: no screenshot block is shown. */
  shot?: string;
}

export interface PersonLink { name: string; url: string }
