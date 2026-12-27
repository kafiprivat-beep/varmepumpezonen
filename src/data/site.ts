// Central brand- og site-konfiguration for Varmepumpezonen.dk
// -----------------------------------------------------------------------------
// Varmepumpezonen.dk er et dansk affiliate-site om varmepumper.

export const SITE = {
  brand: "Varmepumpezonen",
  domain: "varmepumpezonen.dk",
  url: "https://varmepumpezonen.dk",
  /** Standard meta-description til forsiden. */
  description:
    "Guide til varmepumper i Danmark: typer, priser, besparelse, støjregler, tilskud og fradrag.",
  tagline: "Guide til varmepumper",
} as const;

/** Hovedmenu i header. */
export const NAV: { label: string; href: string }[] = [
  { label: "Varmepumpe-guide", href: "/varmepumpe-guide/" },
  { label: "Priser", href: "/artikler/varmepumpe-pris-montering-2026/" },
  { label: "Tilskud", href: "/artikler/varmepumpe-tilskud-fradrag-2026/" },
  { label: "Mærker", href: "/artikler/bedste-varmepumpe-maerker/" },
  { label: "Artikler", href: "/artikler/" },
];
