export type Project = {
  id: string;
  title: string;
  code: string;
  note: string;
  color: string;
};

export type Swatch = { id: string; name: string; color: string; filter: string };
export type Silhouette = { id: string; name: string; variant: string };
export type Material = { id: string; name: string; className: string };
export type Layer = { id: string; name: string };

export const projects: Project[] = [
  { id: "rose", title: "Rosé 露背礼服", code: "ATELIER 08 / LOOK 01", note: "silk charmeuse\n+ low back", color: "#b53347" },
  { id: "coastline", title: "海岸线针织系列", code: "ATELIER 08 / COASTLINE", note: "coastal knit\n+ open texture", color: "#527486" },
  { id: "afternoon", title: "午后衬衫", code: "ATELIER 08 / AFTERNOON", note: "cotton poplin\n+ easy volume", color: "#d5a77b" },
];

export const swatches: Swatch[] = [
  { id: "wine", name: "酒红", color: "#b53347", filter: "none" },
  { id: "ink", name: "墨黑", color: "#1f2626", filter: "hue-rotate(42deg) saturate(.45)" },
  { id: "blush", name: "裸粉", color: "#e3b9a0", filter: "hue-rotate(84deg) saturate(1.1)" },
  { id: "lime", name: "青柠", color: "#d5da56", filter: "hue-rotate(126deg) saturate(1.1)" },
  { id: "blue", name: "雾蓝", color: "#527486", filter: "hue-rotate(168deg) saturate(1.1)" },
];

export const silhouettes: Silhouette[] = [
  { id: "a-line", name: "A 字廓形", variant: "a-line" },
  { id: "column", name: "直筒廓形", variant: "column" },
  { id: "volume", name: "蓬松廓形", variant: "volume" },
];

export const materials: Material[] = [
  { id: "silk", name: "真丝", className: "materialSilk" },
  { id: "linen", name: "亚麻", className: "materialLinen" },
  { id: "tweed", name: "粗花呢", className: "materialTweed" },
  { id: "knit", name: "针织", className: "materialKnit" },
];

export const layers: Layer[] = [
  { id: "dress", name: "Rosé 礼服" },
  { id: "belt", name: "腰间饰带" },
  { id: "model", name: "人台" },
];
