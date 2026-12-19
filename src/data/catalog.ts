import { BOXITY_GAMES } from "@/data/boxity-games";

export type GameCategory =
  | "obby"
  | "adventure"
  | "roleplay"
  | "horror"
  | "simulator"
  | "survival";

export type GameRow = "forYou" | "continue" | "soon" | "fresh" | "action" | "library";

export type Experience = {
  id: string;
  title: string;
  blurb: string;
  category: GameCategory;
  playable: boolean;
  online: number;
  art: "sky" | "gems" | "haunt" | "island" | "cafe" | "woods" | "tower" | "pets";
  row: GameRow;
  seed: number;
  slug?: string;
  thumb?: string;
};

const LOCAL_GAMES: Experience[] = [
  { id: "sky-obby", title: "Sky Obby Challenge", blurb: "Jump floating platforms and pocket gems.", category: "obby", playable: true, online: 128, art: "sky", row: "forYou", seed: 1 },
];

export const EXPERIENCES: Experience[] = [
  ...LOCAL_GAMES,
  ...BOXITY_GAMES.map((game) => ({ ...game })),
];

export const CATEGORIES: { id: "all" | GameCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "obby", label: "Obby" },
  { id: "adventure", label: "Adventure" },
  { id: "roleplay", label: "Roleplay" },
  { id: "horror", label: "Horror" },
  { id: "simulator", label: "Simulator" },
  { id: "survival", label: "Survival" },
];

export const ROW_LABELS: { id: GameRow; label: string }[] = [
  { id: "forYou", label: "For you" },
  { id: "continue", label: "Continue" },
  { id: "soon", label: "Coming soon" },
  { id: "fresh", label: "Fresh picks" },
  { id: "action", label: "Try something new" },
];

export const SKINS = ["#f3d2b3", "#e0ac69", "#c68642", "#8d5524", "#5c3317", "#ffe4c8"];
export const HAIRS = ["none", "short", "spiky", "long", "afro"] as const;
export const FACES = ["smile", "cool", "serious", "wink"] as const;
export const SHIRTS = [
  { id: "blue", color: "#3b82f6", name: "Blue tee" },
  { id: "red", color: "#ef4444", name: "Red tee" },
  { id: "green", color: "#22c55e", name: "Green tee" },
  { id: "ink", color: "#1f2937", name: "Ink tee" },
  { id: "white", color: "#f8fafc", name: "White tee" },
] as const;
export const PANTS = [
  { id: "navy", color: "#1e293b", name: "Navy" },
  { id: "jeans", color: "#1d4ed8", name: "Jeans" },
  { id: "gray", color: "#4b5563", name: "Gray" },
  { id: "black", color: "#111827", name: "Black" },
] as const;
export const ACCESSORIES = ["none", "cap", "glasses", "crown"] as const;

export type ShopItem = {
  id: string;
  name: string;
  price: number;
  kind: "accessory" | "shirt" | "pants" | "face";
  value: string;
};

export const SHOP: ShopItem[] = [
  { id: "cap", name: "Sky cap", price: 75, kind: "accessory", value: "cap" },
  { id: "glasses", name: "Shades", price: 50, kind: "accessory", value: "glasses" },
  { id: "crown", name: "Gold crown", price: 250, kind: "accessory", value: "crown" },
  { id: "shirt-ink", name: "Ink tee", price: 40, kind: "shirt", value: "ink" },
  { id: "shirt-white", name: "White tee", price: 40, kind: "shirt", value: "white" },
  { id: "pants-jeans", name: "Blue jeans", price: 45, kind: "pants", value: "jeans" },
  { id: "face-cool", name: "Cool face", price: 30, kind: "face", value: "cool" },
  { id: "face-wink", name: "Wink face", price: 30, kind: "face", value: "wink" },
];

export const AVATAR_TABS = ["All", "Hats", "Backs", "Skins", "Heads", "Arms", "Torsos", "Legs"] as const;

export const AVATAR_ITEMS = [
  { id: "hat-cap", name: "Sky Cap", tab: "Hats", price: 0 },
  { id: "hat-crown", name: "Gold Crown", tab: "Hats", price: 250 },
  { id: "back-none", name: "No Back", tab: "Backs", price: 0 },
  { id: "skin-fair", name: "Default Skin", tab: "Skins", price: 0 },
  { id: "skin-tan", name: "Warm Skin", tab: "Skins", price: 0 },
  { id: "head-round", name: "Round Head", tab: "Heads", price: 0 },
  { id: "arms-block", name: "Block Arms", tab: "Arms", price: 0 },
  { id: "torso-blue", name: "Blue Torso", tab: "Torsos", price: 0 },
  { id: "torso-ink", name: "Ink Torso", tab: "Torsos", price: 40 },
  { id: "legs-navy", name: "Navy Legs", tab: "Legs", price: 0 },
  { id: "legs-jeans", name: "Jean Legs", tab: "Legs", price: 45 },
] as const;

export const BUNDLES = [
  { id: "starter", name: "Starter Pack", detail: "A cap and a new shirt.", price: 72, was: 120, items: 2 },
  { id: "drip", name: "Full Drip", detail: "Hat, shirt, and pants together.", price: 189, was: 315, items: 4 },
  { id: "hats", name: "Hat Trick", detail: "Three hats for different moods.", price: 294, was: 490, items: 3 },
];

export const CRATES = [
  { id: "daily", name: "Daily Box", detail: "One free crate every day.", price: 0 },
  { id: "emerald", name: "Emerald Crate", detail: "Mostly common, sometimes better.", price: 60 },
  { id: "tangerine", name: "Tangerine Crate", detail: "A bright everyday crate.", price: 80 },
];

export const CLANS = [
  { tag: "NOVA", name: "Nova Squad", members: 1284 },
  { tag: "HARB", name: "Harbor Kids", members: 860 },
  { tag: "PIXL", name: "Pixel Club", members: 2401 },
  { tag: "CAMP", name: "Camp Badge", members: 412 },
];

export const UPDATES = [
  { id: "u1", title: "Sky Obby Challenge is the one you can play", body: "The other experiences are previews. Jump the sky course, grab gems, and come back tomorrow for the daily box." },
  { id: "u2", title: "Avatar catalog is open", body: "Hats, skins, and clothes save on this browser. Bundles and crates spend Gems you earn in-game." },
];

export const TAGS = [
  { name: "Obby", count: 5 },
  { name: "Adventure", count: 4 },
  { name: "Roleplay", count: 3 },
  { name: "Simulator", count: 3 },
  { name: "Horror", count: 2 },
  { name: "Survival", count: 2 },
];

export const MISSIONS = [
  { id: "checkin", name: "Daily check-in", detail: "Open Vexora today.", xp: 50, gems: 10 },
  { id: "shop", name: "Window shopping", detail: "Open the avatar shop.", xp: 25, gems: 5 },
  { id: "play", name: "Warm up", detail: "Play Sky Obby.", xp: 100, gems: 20 },
];
