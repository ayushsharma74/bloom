export type FlowerType =
  | "rose" | "tulip" | "daisy" | "sunflower" | "cherry"
  | "peony" | "lavender" | "orchid" | "poppy"
  | "wildflower" | "magnolia" | "cosmos" | "anemone";

export interface FlowerSlot {
  type: FlowerType;
  color: string;
}

export interface Arrangement {
  x: number;
  y: number;
  scale: number;
  rotation: number;
}

export interface Wrapping {
  name: string;
  color: string;
  stripe: string;
}

export interface Theme {
  id: string;
  name: string;
  bg: string;
  accent: string;
  text: string;
  card: string;
}

export type AppStep = "landing" | "bouquet" | "letter" | "theme" | "preview";

export interface BouquetData {
  flowers: FlowerSlot[];
  arrangement: string;
  wrapping: Wrapping;
  themeId: string;
  letter: string;
  recipientName: string;
  senderName: string;
}
