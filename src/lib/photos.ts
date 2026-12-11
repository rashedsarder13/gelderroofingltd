import type { StaticImageData } from "next/image";

import heroRoofTiling from "@/assets/photos/hero-roof-tiling.jpg";
import rooferClayTiles from "@/assets/photos/roofer-clay-tiles.jpg";
import roofLadderChimney from "@/assets/photos/roof-ladder-chimney.jpg";
import roofFixingDetail from "@/assets/photos/roof-fixing-detail.jpg";
import cottageChimneys from "@/assets/photos/cottage-chimneys.jpg";
import gutterRoofline from "@/assets/photos/gutter-roofline.jpg";
import stoneSlateRoof from "@/assets/photos/stone-slate-roof.jpg";
import darkTilePattern from "@/assets/photos/dark-tile-pattern.jpg";
import brickHouseDormers from "@/assets/photos/brick-house-dormers.jpg";
import stoneCottageSlate from "@/assets/photos/stone-cottage-slate.jpg";
import slateTexture from "@/assets/photos/slate-texture.jpg";
import terracedStreet from "@/assets/photos/terraced-street.jpg";
import tiledRoofBrickChimney from "@/assets/photos/tiled-roof-brick-chimney.jpg";
import brickChimneyTrees from "@/assets/photos/brick-chimney-trees.jpg";
import chimneyFells from "@/assets/photos/chimney-fells.jpg";
import metalGutter from "@/assets/photos/metal-gutter.jpg";
import darkRoofTiles from "@/assets/photos/dark-roof-tiles.jpg";
import creamHouseChimneys from "@/assets/photos/cream-house-chimneys.jpg";
import brickHousesRow from "@/assets/photos/brick-houses-row.jpg";
import redChimneyTiles from "@/assets/photos/red-chimney-tiles.jpg";

/**
 * All photography is royalty-free stock from Unsplash (Unsplash License) and is
 * ILLUSTRATIVE ONLY. None of these images show Gelder Roofing Ltd's own work.
 * Replace them with the company's real project photographs before launch.
 */
export type Photo = {
  src: StaticImageData;
  alt: string;
  credit: string;
};

const p = (src: StaticImageData, alt: string, credit: string): Photo => ({ src, alt, credit });

export const photos = {
  hero: p(heroRoofTiling, "Two roofers laying dark concrete roof tiles on a new pitched roof", "Sergej, Unsplash"),
  rooferClayTiles: p(rooferClayTiles, "A roofer working on a red clay tiled roof with scaffolding in place", "Christer Lässman, Unsplash"),
  roofLadderChimney: p(roofLadderChimney, "A roof ladder resting against a stone chimney stack on a pitched roof", "Martin Martz, Unsplash"),
  roofFixingDetail: p(roofFixingDetail, "Close-up of hands fastening roofing sheets with a hand tool", "Sergio Martins, Unsplash"),
  cottageChimneys: p(cottageChimneys, "A stone cottage with a tiled roof and twin brick chimney stacks", "T, Unsplash"),
  gutterRoofline: p(gutterRoofline, "Guttering along the edge of a tiled roof against a blue sky", "Aleksi Partanen, Unsplash"),
  stoneSlateRoof: p(stoneSlateRoof, "A weathered stone slate roof under a cloudy sky", "Vladimir Khoteev, Unsplash"),
  darkTilePattern: p(darkTilePattern, "Rows of dark grey interlocking roof tiles in strong sunlight", "Michael Jasmund, Unsplash"),
  brickHouseDormers: p(brickHouseDormers, "A brick house with a clay tiled roof, dormer windows and chimneys", "T, Unsplash"),
  stoneCottageSlate: p(stoneCottageSlate, "A stone cottage with a steep slate roof and chimney", "Abby Rurenko, Unsplash"),
  slateTexture: p(slateTexture, "Close-up of overlapping grey roof slates", "Greg Rosenke, Unsplash"),
  terracedStreet: p(terracedStreet, "A long street of brick terraced houses in northern England", "William V, Unsplash"),
  tiledRoofBrickChimney: p(tiledRoofBrickChimney, "An old clay tiled roof with a brick chimney stack", "Annie Spratt, Unsplash"),
  brickChimneyTrees: p(brickChimneyTrees, "A brick chimney rising above a roofline and gutter, framed by trees", "Grace Anne Bobadilla, Unsplash"),
  chimneyFells: p(chimneyFells, "A stone chimney stack silhouetted against hills", "Charlie Devinett-Jones, Unsplash"),
  metalGutter: p(metalGutter, "Close-up of a metal gutter running beneath a roof edge", "Ian Talmacs, Unsplash"),
  darkRoofTiles: p(darkRoofTiles, "Dark interlocking roof tiles in close-up", "Lukáš Patúc, Unsplash"),
  creamHouseChimneys: p(creamHouseChimneys, "A cream rendered house with a dark slate roof and chimneys", "T, Unsplash"),
  brickHousesRow: p(brickHousesRow, "A row of red brick houses with pitched tiled roofs", "Modunite Ltd, Unsplash"),
  redChimneyTiles: p(redChimneyTiles, "A red brick chimney stack on a terracotta tiled roof", "Xin, Unsplash"),
} satisfies Record<string, Photo>;
