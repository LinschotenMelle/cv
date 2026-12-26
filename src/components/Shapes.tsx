import type { CssVariables } from "@/lib/css-variables";
import "./shapes.css";

// Floating squares and rings behind a chapter; speed and rotation are scaled by the scroll offset.
const SHAPES = [
  { x: "6%", top: "18%", size: "46px", speed: -0.12, rotation: 0.05, ring: false },
  { x: "88%", top: "12%", size: "34px", speed: -0.3, rotation: 0, ring: true },
  { x: "72%", top: "58%", size: "70px", speed: -0.2, rotation: -0.04, ring: false },
  { x: "14%", top: "72%", size: "26px", speed: -0.38, rotation: 0, ring: true },
  { x: "46%", top: "86%", size: "30px", speed: -0.16, rotation: 0.08, ring: false },
  { x: "58%", top: "30%", size: "20px", speed: -0.26, rotation: 0, ring: true },
] as const;

export function Shapes({ flipped = false }: { flipped?: boolean }) {
  return (
    <div className={flipped ? "shapes flip" : "shapes"} aria-hidden="true">
      {SHAPES.map((shape) => {
        const style: CssVariables = {
          "--shape-x": shape.x,
          "--shape-top": shape.top,
          "--shape-size": shape.size,
          "--shape-speed": shape.speed,
          "--shape-rotation": shape.rotation,
        };
        return (
          <i
            key={`${shape.x}-${shape.top}`}
            className={shape.ring ? "ring" : undefined}
            style={style}
          />
        );
      })}
    </div>
  );
}
