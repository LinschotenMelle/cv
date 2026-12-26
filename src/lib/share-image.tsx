import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BRAND_BLUE, BRAND_BLUE_DEEP, PERSON } from "./site";

const SKY = "#A9D2FF";
const MINT = "#7BE8AF";
const EMBER = "#E8904F";
const GREEN = "#0E5932";
const FORGE = "#16231C";

// next/og cannot read woff2, so the woff files from @fontsource are used here.
function loadFont(packageName: string, fileName: string) {
  return readFile(
    join(process.cwd(), "node_modules", "@fontsource", packageName, "files", fileName),
  );
}

async function loadShareFonts() {
  const [outfitMedium, outfitExtraBold, bebasNeue] = await Promise.all([
    loadFont("outfit", "outfit-latin-500-normal.woff"),
    loadFont("outfit", "outfit-latin-800-normal.woff"),
    loadFont("bebas-neue", "bebas-neue-latin-400-normal.woff"),
  ]);
  return [
    { name: "Outfit", data: outfitMedium, weight: 500 as const, style: "normal" as const },
    { name: "Outfit", data: outfitExtraBold, weight: 800 as const, style: "normal" as const },
    { name: "Bebas Neue", data: bebasNeue, weight: 400 as const, style: "normal" as const },
  ];
}

// Read once at module level, so the images are generated at build time instead of per request.
const SHARE_FONTS = await loadShareFonts();

const BRAND_BACKGROUND = `radial-gradient(ellipse 90% 80% at 50% 35%, #3371EC 0%, ${BRAND_BLUE} 45%, ${BRAND_BLUE_DEEP} 100%)`;

/** Open Graph and Twitter preview: the hero of the site in 1200×630. */
export function renderShareImage(size: { width: number; height: number }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 72px",
        color: "#fff",
        backgroundColor: BRAND_BLUE,
        backgroundImage: BRAND_BACKGROUND,
        fontFamily: "Outfit",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 24,
          fontWeight: 800,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
        }}
      >
        <span>{PERSON.name}</span>
        <span style={{ color: SKY }}>mellelinschoten.nl</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 150, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.02em" }}>
          {PERSON.givenName}
        </div>
        <div style={{ fontSize: 150, fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.02em" }}>
          {PERSON.familyName}
        </div>
        <div style={{ marginTop: 26, fontSize: 38, fontWeight: 500, color: SKY }}>
          App developer uit Hapert
        </div>
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        <div
          style={{
            display: "flex",
            padding: "10px 24px",
            borderRadius: 999,
            background: GREEN,
            color: MINT,
            fontSize: 28,
            fontWeight: 800,
          }}
        >
          HyCare
        </div>
        <div
          style={{
            display: "flex",
            padding: "8px 24px 4px",
            borderRadius: 999,
            background: FORGE,
            color: EMBER,
            fontSize: 36,
            fontFamily: "Bebas Neue",
            letterSpacing: "0.04em",
          }}
        >
          ProtoForge
        </div>
      </div>
    </div>,
    { ...size, fonts: SHARE_FONTS },
  );
}

/** Apple touch icon: the monogram on the brand blue, without transparency. */
export function renderAppleIcon(size: { width: number; height: number }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: BRAND_BLUE,
        backgroundImage: BRAND_BACKGROUND,
        color: "#fff",
        fontFamily: "Outfit",
        fontSize: 92,
        fontWeight: 800,
        letterSpacing: "-0.04em",
      }}
    >
      ML
    </div>,
    { ...size, fonts: SHARE_FONTS },
  );
}
