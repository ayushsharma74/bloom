import React, { useState, useCallback } from "react";
import type { AppStep, FlowerSlot, Wrapping, Theme } from "./types";
import { WRAPPING_PRESETS, THEMES, DEFAULT_FLOWERS } from "./constants";
import { LandingPage, BouquetBuilder, LetterPage, ThemePage, PreviewPage } from "./pages";
import { StepBar } from "./ui";

const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp    { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeIn    { from{opacity:0} to{opacity:1} }
  @keyframes float     { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
  @keyframes floatSlow { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-20px) rotate(3deg)} }
  @keyframes spin      { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes spinSlow  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes pulse     { 0%,100%{transform:scale(1);opacity:0.7} 50%{transform:scale(1.12);opacity:1} }
  @keyframes heartFloat { 0%{opacity:1;transform:translateY(0) scale(1) rotate(0deg)} 100%{opacity:0;transform:translateY(-140px) scale(0.4) rotate(20deg)} }
  @keyframes petalDrift { 0%{opacity:0;transform:translateY(-20px) rotate(0deg)} 10%{opacity:1} 100%{opacity:0;transform:translateY(110vh) rotate(720deg)} }
  @keyframes bloomIn   { 0%{opacity:0;transform:scale(0.2) rotate(-15deg)} 65%{transform:scale(1.06) rotate(2deg)} 100%{opacity:1;transform:scale(1) rotate(0deg)} }
  @keyframes envelopeWobble { 0%,100%{transform:rotate(0deg) scale(1)} 30%{transform:rotate(-4deg) scale(1.03)} 70%{transform:rotate(4deg) scale(1.03)} }
  @keyframes lidOpen   { from{transform:rotateX(0deg)} to{transform:rotateX(-170deg)} }
  @keyframes slideUp   { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  @keyframes letterUnfold { from{opacity:0;transform:scaleY(0.05) translateY(-10px)} to{opacity:1;transform:scaleY(1) translateY(0)} }
  @keyframes shimmer   { 0%{background-position:200% center} 100%{background-position:-200% center} }
  @keyframes sparkle   { 0%,100%{opacity:0;transform:scale(0) rotate(0deg)} 50%{opacity:1;transform:scale(1) rotate(180deg)} }
  @keyframes starPop   { 0%{opacity:0;transform:scale(0)} 60%{opacity:1;transform:scale(1.3)} 100%{opacity:0.8;transform:scale(1)} }
  @keyframes ripple    { 0%{transform:scale(0);opacity:0.8} 100%{transform:scale(4);opacity:0} }
  @keyframes gradientShift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
  @keyframes typewriter { from{width:0} to{width:100%} }
  @keyframes blink     { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes confettiFall { 0%{transform:translateY(-10px) rotate(0deg);opacity:1} 100%{transform:translateY(105vh) rotate(720deg);opacity:0} }
  @keyframes glow      { 0%,100%{box-shadow:0 0 20px rgba(212,84,122,0.3)} 50%{box-shadow:0 0 50px rgba(212,84,122,0.7), 0 0 80px rgba(212,84,122,0.3)} }

  .bloom-btn {
    transition: all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
  }
  .bloom-btn:hover {
    transform: translateY(-2px) scale(1.03) !important;
  }
  .bloom-btn:active {
    transform: scale(0.97) !important;
  }

  .step-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  .step-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 40px rgba(180,80,120,0.18) !important;
  }

  textarea:focus, input:focus {
    outline: none !important;
    border-color: #d4547a !important;
    box-shadow: 0 0 0 3px rgba(212,84,122,0.12) !important;
  }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #faf7f4; }
  ::-webkit-scrollbar-thumb { background: #e8d5dc; border-radius: 3px; }
`;

export default function BloomApp() {
  const [step, setStep] = useState<AppStep>("landing");
  const [arrangement, setArrangement] = useState("Classic");
  const [wrapping, setWrapping] = useState<Wrapping>(WRAPPING_PRESETS[0]);
  const [selectedSlot, setSelectedSlot] = useState(0);
  const [flowers, setFlowers] = useState<FlowerSlot[]>(DEFAULT_FLOWERS);
  const [recipientName, setRecipientName] = useState("");
  const [senderName, setSenderName] = useState("");
  const [letterText, setLetterText] = useState("");
  const [activeFont, setActiveFont] = useState<"cursive" | "serif">("cursive");
  const [selectedTheme, setSelectedTheme] = useState<Theme>(THEMES[0]);
  const [isSaving, setIsSaving] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);

  const updateFlower = useCallback(
    (field: keyof FlowerSlot, value: string) => {
      setFlowers((prev) => {
        const n = [...prev];
        n[selectedSlot] = { ...n[selectedSlot], [field]: value as FlowerSlot["type"] };
        return n;
      });
    },
    [selectedSlot]
  );

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch("/api/bouquet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flowers,
          arrangement,
          wrapping,
          themeId: selectedTheme.id,
          letter: letterText,
          recipientName,
          senderName,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setSavedId(data.id);
        alert(`Bouquet saved! Share this link: /bouquet/${data.id}`);
      }
    } catch (error) {
      console.error("Failed to save bouquet:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (step === "landing") return <LandingPage onStart={() => setStep("bouquet")} />;

  if (step === "preview")
    return (
      <PreviewPage
        flowers={flowers}
        arrangement={arrangement}
        wrapping={wrapping}
        letter={letterText}
        recipientName={recipientName}
        senderName={senderName}
        theme={selectedTheme}
        onBack={() => setStep("theme")}
        onSave={handleSave}
        isSaving={isSaving}
      />
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fdf8f5",
        fontFamily: "'Cormorant Garamond',Georgia,serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <style>{GLOBAL_CSS}</style>

      {/* Header */}
      <header
        style={{
          width: "100%",
          maxWidth: 880,
          padding: "20px 22px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(0,0,0,0.07)",
        }}
      >
        <button
          onClick={() => setStep("landing")}
          style={{
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: 24,
            color: "#1e1820",
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Cormorant Garamond',serif",
            letterSpacing: 0.5,
          }}
        >
          Bloom
        </button>
        <div style={{ width: 300 }}>
          <StepBar current={step} />
        </div>
      </header>

      <div
        style={{
          display: "flex",
          gap: 28,
          width: "100%",
          maxWidth: 880,
          padding: "28px 22px",
          alignItems: "flex-start",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {/* Bouquet Step */}
        {step === "bouquet" && (
          <BouquetBuilder
            flowers={flowers}
            arrangement={arrangement}
            wrapping={wrapping}
            selectedSlot={selectedSlot}
            onSelectSlot={setSelectedSlot}
            onUpdateFlower={updateFlower}
            onArrangementChange={setArrangement}
            onWrappingChange={setWrapping}
            onNext={() => setStep("letter")}
          />
        )}

        {/* Letter Step */}
        {step === "letter" && (
          <LetterPage
            flowers={flowers}
            arrangement={arrangement}
            wrapping={wrapping}
            recipientName={recipientName}
            senderName={senderName}
            letterText={letterText}
            activeFont={activeFont}
            onRecipientNameChange={setRecipientName}
            onSenderNameChange={setSenderName}
            onLetterTextChange={setLetterText}
            onFontChange={setActiveFont}
            onNext={() => setStep("theme")}
            onBack={() => setStep("bouquet")}
          />
        )}

        {/* Theme Step */}
        {step === "theme" && (
          <ThemePage
            flowers={flowers}
            arrangement={arrangement}
            wrapping={wrapping}
            letterText={letterText}
            senderName={senderName}
            selectedTheme={selectedTheme}
            onThemeChange={setSelectedTheme}
            onNext={() => setStep("preview")}
            onBack={() => setStep("letter")}
          />
        )}
      </div>
    </div>
  );
}
