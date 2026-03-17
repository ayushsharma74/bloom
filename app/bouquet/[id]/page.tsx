"use client"

import { PreviewPage } from "@/app/components/pages";
import { THEMES, DEFAULT_FLOWERS } from "@/app/components/constants";
import type { FlowerSlot, Wrapping, Theme } from "@/app/components/types";
import { useEffect, useState } from "react";

interface BouquetPageProps {
  params: Promise<{ id: string }>;
}

export default function BouquetPage({ params }: BouquetPageProps) {
  const [ bouquet, setBouquet] = useState<{
    flowers: unknown;
    arrangement: string;
    wrapping: unknown;
    themeId: string;
    letter?: string;
    recipientName?: string;
    senderName?: string;
  } | null>(null);

  useEffect(() => {
    const fetchBouquet = async () => {
      const { id } = await params;
      const res = await fetch(`/api/bouquet?id=${id}`);
      const data = await res.json();
      if (data) setBouquet(data);
    };
    fetchBouquet();
  }, [params]);

  const data = bouquet || {
    flowers: DEFAULT_FLOWERS,
    arrangement: "Classic",
    wrapping: { name: "Blush", color: "#ffd6e7", stripe: "#f4a0b8" },
    themeId: "blush",
    letter: "You mean the world to me! 💕",
    recipientName: "Someone Special",
    senderName: "Your Name",
  };

  const flowers: FlowerSlot[] = (typeof data.flowers === 'string' ? JSON.parse(data.flowers) : data.flowers) as FlowerSlot[];
  const palette = flowers.map((f) => f.color);
  const arrangement = data.arrangement;
  const wrapping: Wrapping = (typeof data.wrapping === 'string' ? JSON.parse(data.wrapping) : data.wrapping) as Wrapping;
  const theme: Theme = THEMES.find((t) => t.id === data.themeId) || THEMES[0];
  const letter = data.letter || "";
  const recipientName = data.recipientName || "";
  const senderName = data.senderName || "";

  return (
    <PreviewPage
      flowers={flowers}
      arrangement={arrangement}
      wrapping={wrapping}
      letter={letter}
      recipientName={recipientName}
      senderName={senderName}
      theme={theme}
      onBack={() => window.history.back()}
    />
  );
}
