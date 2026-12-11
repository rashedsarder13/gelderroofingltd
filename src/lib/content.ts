import { photos, type Photo } from "./photos";

/**
 * SERVICES — AWAITING CONFIRMATION FROM GELDER ROOFING LTD.
 *
 * The company's Facebook page could not be accessed when this site was built,
 * so the list below covers common domestic roofing work and must be checked
 * with the business before launch. Remove or rename anything they don't offer.
 * The website shows a visible note to this effect in the Services section.
 */
export type Service = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  typicalWork: string[];
  photo: Photo;
};

export const services: Service[] = [
  {
    id: "roof-repairs",
    title: "Roof Repairs",
    summary:
      "Slipped tiles, leaks and storm damage looked at properly, so the cause is fixed rather than just the symptom.",
    detail:
      "A small problem on a roof rarely stays small. Whether it's a single slipped tile, a damp patch on a bedroom ceiling or damage after a storm, the first step is finding out exactly what's going on, then explaining it to you plainly before any work is agreed.",
    typicalWork: [
      "Replacing slipped, cracked or missing tiles and slates",
      "Tracing and repairing leaks",
      "Ridge and hip repairs",
      "Repairs after storm damage",
    ],
    photo: photos.roofLadderChimney,
  },
  {
    id: "re-roofing",
    title: "Re-roofing & Replacement",
    summary:
      "When repairs no longer make sense, a full strip and re-roof, built carefully from the battens up.",
    detail:
      "Every roof reaches a point where patching it costs more than it saves. If that's where yours is, we'll talk you through the options and the materials that suit your property, and what the job will involve from start to finish.",
    typicalWork: [
      "Full strip and re-roof",
      "New underlay and battens",
      "Re-tiling and re-slating",
      "Ridge, hip and verge finishing",
    ],
    photo: photos.rooferClayTiles,
  },
  {
    id: "slate-tile",
    title: "Slate & Tile Roofing",
    summary:
      "Natural slate, stone and tiled roofs, including the older stone-built properties found across Bradford.",
    detail:
      "Yorkshire's housing stock is full of stone, slate and traditional tiled roofs, and they need to be handled with care. Matching materials, keeping the character of the building and doing the job neatly all matter just as much as keeping the weather out.",
    typicalWork: [
      "Natural slate roofs",
      "Stone slate roofs",
      "Clay and concrete tiles",
      "Matching existing materials",
    ],
    photo: photos.stoneSlateRoof,
  },
  {
    id: "flat-roofing",
    title: "Flat Roofing",
    summary:
      "Flat roofs on extensions, garages and dormers, assessed and recovered using suitable modern systems.",
    detail:
      "Flat roofs on extensions, garages and dormers take a lot of punishment from standing water and the weather. We'll look at the condition of the existing roof and deck and recommend whether a repair or a full recovering is the right answer.",
    typicalWork: [
      "Extension and garage roofs",
      "Dormer roofs",
      "Flat roof repairs",
      "Full flat roof replacement",
    ],
    photo: photos.roofFixingDetail,
  },
  {
    id: "chimneys",
    title: "Chimney Work",
    summary:
      "Repointing, flashing and stack repairs to keep chimneys sound and stop water getting in where they meet the roof.",
    detail:
      "Chimneys are one of the most common places for water to get into a home, usually where the stack meets the roof. Worn pointing, tired flashing and cracked flaunching can all be put right before they cause damage inside.",
    typicalWork: [
      "Chimney repointing",
      "Lead flashing",
      "Flaunching and pots",
      "Chimney stack repairs",
    ],
    photo: photos.cottageChimneys,
  },
  {
    id: "roofline",
    title: "Guttering & Roofline",
    summary:
      "Gutters, fascias and soffits repaired or renewed so rainwater is carried safely away from your home.",
    detail:
      "Blocked, sagging or leaking gutters send water where it shouldn't go, down walls and into brickwork. Sound guttering and roofline boards protect the whole house, not just the roof.",
    typicalWork: [
      "Gutter repairs and replacement",
      "Fascias and soffits",
      "Downpipes",
      "Gutter clearing",
    ],
    photo: photos.gutterRoofline,
  },
];

/** Illustrative gallery — stock photography, NOT Gelder Roofing Ltd projects. */
export const galleryItems: { photo: Photo; caption: string; tall?: boolean }[] = [
  { photo: photos.tiledRoofBrickChimney, caption: "Traditional clay tiles and brick stack", tall: true },
  { photo: photos.brickHousesRow, caption: "Pitched tiled roofs on brick houses" },
  { photo: photos.brickHouseDormers, caption: "Tiled roof with dormer windows" },
  { photo: photos.slateTexture, caption: "Overlapping slate coursework" },
  { photo: photos.chimneyFells, caption: "Stone chimney stack", tall: true },
  { photo: photos.redChimneyTiles, caption: "Brick chimney on a clay tiled roof" },
  { photo: photos.brickChimneyTrees, caption: "Chimney, roofline and guttering", tall: true },
  { photo: photos.metalGutter, caption: "Metal guttering detail" },
  { photo: photos.creamHouseChimneys, caption: "Slate roof on a rendered house" },
];
