import { RotateCw } from "lucide-react";
import { useRef, type KeyboardEvent, type PointerEvent } from "react";

import { findSticker } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { usePlanner } from "@/lib/planner-store";
import type { PlacedSticker } from "@/lib/planner-types";
import { cn } from "@/lib/utils";

import { StickerArt } from "./StickerArt";

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const MIN_SCALE = 0.4;
export const MAX_SCALE = 2.5;

type Gesture =
  | { kind: "move"; id: string; startX: number; startY: number; originX: number; originY: number }
  | {
      kind: "transform";
      id: string;
      cx: number;
      cy: number;
      startDist: number;
      startAngle: number;
      originScale: number;
      originRotation: number;
    };

export function StickerBoard({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}) {
  const { t } = useI18n();
  const { state, dispatch } = usePlanner();
  const boardRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);

  const update = (id: string, patch: Partial<PlacedSticker>) =>
    dispatch({ type: "sticker/update", id, patch });

  function startMove(e: PointerEvent<HTMLDivElement>, s: PlacedSticker) {
    if (e.button !== 0) return;
    onSelect(s.id);
    e.currentTarget.setPointerCapture(e.pointerId);
    gesture.current = {
      kind: "move",
      id: s.id,
      startX: e.clientX,
      startY: e.clientY,
      originX: s.x,
      originY: s.y,
    };
  }

  function startTransform(e: PointerEvent<HTMLButtonElement>, s: PlacedSticker) {
    e.stopPropagation();
    const board = boardRef.current?.getBoundingClientRect();
    if (!board) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const cx = board.left + (s.x / 100) * board.width;
    const cy = board.top + (s.y / 100) * board.height;
    gesture.current = {
      kind: "transform",
      id: s.id,
      cx,
      cy,
      startDist: Math.max(8, Math.hypot(e.clientX - cx, e.clientY - cy)),
      startAngle: Math.atan2(e.clientY - cy, e.clientX - cx),
      originScale: s.scale,
      originRotation: s.rotation,
    };
  }

  function onPointerMove(e: PointerEvent) {
    const g = gesture.current;
    const board = boardRef.current?.getBoundingClientRect();
    if (!g || !board) return;
    if (g.kind === "move") {
      const x = clamp(g.originX + ((e.clientX - g.startX) / board.width) * 100, 2, 98);
      const y = clamp(g.originY + ((e.clientY - g.startY) / board.height) * 100, 2, 98);
      update(g.id, { x, y });
    } else {
      const dist = Math.hypot(e.clientX - g.cx, e.clientY - g.cy);
      const angle = Math.atan2(e.clientY - g.cy, e.clientX - g.cx);
      const scale = clamp(g.originScale * (dist / g.startDist), MIN_SCALE, MAX_SCALE);
      let rotation = g.originRotation + ((angle - g.startAngle) * 180) / Math.PI;
      rotation = ((((rotation + 180) % 360) + 360) % 360) - 180;
      update(g.id, { scale, rotation: Math.round(rotation) });
    }
  }

  const endGesture = () => {
    gesture.current = null;
  };

  function onKey(e: KeyboardEvent, s: PlacedSticker) {
    const stepPct = e.shiftKey ? 5 : 1;
    const handled: Record<string, () => void> = {
      ArrowLeft: () => update(s.id, { x: clamp(s.x - stepPct, 2, 98) }),
      ArrowRight: () => update(s.id, { x: clamp(s.x + stepPct, 2, 98) }),
      ArrowUp: () => update(s.id, { y: clamp(s.y - stepPct, 2, 98) }),
      ArrowDown: () => update(s.id, { y: clamp(s.y + stepPct, 2, 98) }),
      "+": () => update(s.id, { scale: clamp(s.scale + 0.1, MIN_SCALE, MAX_SCALE) }),
      "=": () => update(s.id, { scale: clamp(s.scale + 0.1, MIN_SCALE, MAX_SCALE) }),
      "-": () => update(s.id, { scale: clamp(s.scale - 0.1, MIN_SCALE, MAX_SCALE) }),
      "[": () => update(s.id, { rotation: s.rotation - 15 }),
      "]": () => update(s.id, { rotation: s.rotation + 15 }),
      Delete: () => {
        dispatch({ type: "sticker/delete", id: s.id });
        onSelect(null);
      },
      Backspace: () => {
        dispatch({ type: "sticker/delete", id: s.id });
        onSelect(null);
      },
    };
    const fn = handled[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  }

  return (
    <div
      ref={boardRef}
      role="group"
      aria-label={t("st.board")}
      dir="ltr"
      onPointerDown={(e) => e.target === e.currentTarget && onSelect(null)}
      className="dot-grid relative aspect-[4/3] w-full touch-none select-none overflow-hidden rounded-2xl border border-border bg-paper shadow-sheet"
    >
      {state.stickers.length === 0 ? (
        <p
          className="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center text-sm text-muted-foreground"
          dir="auto"
        >
          {t("st.selectHint")}
        </p>
      ) : null}
      {state.stickers.map((s) => {
        const def = findSticker(s.stickerId);
        const selected = s.id === selectedId;
        const label = s.customSrc ? t("st.custom") : def ? t(def.label) : s.stickerId;
        return (
          <div
            key={s.id}
            role="button"
            tabIndex={0}
            aria-label={label}
            aria-pressed={selected}
            onPointerDown={(e) => startMove(e, s)}
            onPointerMove={onPointerMove}
            onPointerUp={endGesture}
            onPointerCancel={endGesture}
            onKeyDown={(e) => onKey(e, s)}
            onFocus={() => onSelect(s.id)}
            className={cn(
              "absolute cursor-grab outline-none active:cursor-grabbing",
              selected ? "z-10" : "z-[1]",
            )}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              transform: `translate(-50%, -50%) rotate(${s.rotation}deg) scale(${s.scale})`,
            }}
          >
            <div
              className={cn(
                "relative rounded-[1.4rem] p-1 transition-shadow",
                selected && "ring-2 ring-primary ring-offset-2 ring-offset-paper",
              )}
            >
              <StickerArt def={def} customSrc={s.customSrc} />
              {selected ? (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label={t("st.handle")}
                  title={t("st.handle")}
                  onPointerDown={(e) => startTransform(e, s)}
                  onPointerMove={onPointerMove}
                  onPointerUp={endGesture}
                  onPointerCancel={endGesture}
                  className="absolute -bottom-3 -right-3 grid size-7 cursor-nwse-resize place-items-center rounded-full border border-border bg-card text-primary shadow-paper"
                >
                  <RotateCw className="size-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
