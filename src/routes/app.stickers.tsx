import { createFileRoute } from "@tanstack/react-router";
import { ImagePlus, RotateCcw, RotateCw, Trash2 } from "lucide-react";
import { useRef, useState, type ChangeEvent } from "react";

import { PageHeader, Panel } from "@/components/app/AppShell";
import { ClearBadge, LockedHint } from "@/components/app/LockedHint";
import { StickerArt } from "@/components/planner/StickerArt";
import { MAX_SCALE, MIN_SCALE, StickerBoard } from "@/components/planner/StickerBoard";
import { Notice } from "@/components/site/Notice";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { STICKERS } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { newId } from "@/lib/planner-logic";
import { usePlanner } from "@/lib/planner-store";
import { canUse } from "@/lib/plans";

export const Route = createFileRoute("/app/stickers")({
  head: () => ({
    meta: [
      { title: "Sticker board — MINIMA" },
      {
        name: "description",
        content: "Arrange built-in stickers on a board: move, resize and rotate them.",
      },
      { property: "og:title", content: "Sticker board — MINIMA" },
      {
        property: "og:description",
        content: "Arrange, resize and rotate stickers in the MINIMA demo planner.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: StickersPage,
});

const ACCEPTED = ["image/png", "image/jpeg", "image/webp"];
const MAX_BYTES = 2 * 1024 * 1024;

function StickersPage() {
  const { t } = useI18n();
  const { state, dispatch } = usePlanner();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [uploads, setUploads] = useState<string[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const selected = state.stickers.find((s) => s.id === selectedId) ?? null;
  const canUpload = canUse(state.plan, "stickerUpload");

  function place(stickerId: string, customSrc?: string) {
    const id = newId("s");
    dispatch({
      type: "sticker/add",
      sticker: {
        id,
        stickerId,
        x: 40 + Math.random() * 20,
        y: 40 + Math.random() * 20,
        scale: 1,
        rotation: Math.round(Math.random() * 16 - 8),
        ...(customSrc ? { customSrc } : {}),
      },
    });
    setSelectedId(id);
  }

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!ACCEPTED.includes(file.type) || file.size > MAX_BYTES) {
      setUploadError(t("st.uploadErr"));
      return;
    }
    setUploadError(null);
    // Session-only preview: nothing leaves the browser and nothing is saved.
    setUploads((u) => [...u, URL.createObjectURL(file)]);
  }

  return (
    <>
      <PageHeader
        title={t("st.title")}
        sub={t("st.sub")}
        actions={
          <Button
            variant="paper"
            onClick={() => {
              dispatch({ type: "sticker/clear" });
              setSelectedId(null);
            }}
            disabled={state.stickers.length === 0}
          >
            <Trash2 aria-hidden="true" />
            {t("st.clear")}
          </Button>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-4">
          <StickerBoard selectedId={selectedId} onSelect={setSelectedId} />
          <p className="text-xs text-muted-foreground">{t("st.selectHint")}</p>
        </div>

        <aside className="space-y-6">
          <Panel title={t("st.selected")}>
            {selected ? (
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label id="size-label">{t("st.size")}</Label>
                  <Slider
                    aria-labelledby="size-label"
                    min={MIN_SCALE * 100}
                    max={MAX_SCALE * 100}
                    step={5}
                    value={[Math.round(selected.scale * 100)]}
                    onValueChange={([v = 100]) =>
                      dispatch({
                        type: "sticker/update",
                        id: selected.id,
                        patch: { scale: v / 100 },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label id="rot-label">
                    {t("st.rotation")}{" "}
                    <span className="tabular-nums text-muted-foreground" dir="ltr">
                      {selected.rotation}°
                    </span>
                  </Label>
                  <Slider
                    aria-labelledby="rot-label"
                    min={-180}
                    max={180}
                    step={1}
                    value={[selected.rotation]}
                    onValueChange={([v = 0]) =>
                      dispatch({ type: "sticker/update", id: selected.id, patch: { rotation: v } })
                    }
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="paper"
                    size="icon"
                    aria-label={`${t("st.rotation")} −15°`}
                    onClick={() =>
                      dispatch({
                        type: "sticker/update",
                        id: selected.id,
                        patch: { rotation: selected.rotation - 15 },
                      })
                    }
                  >
                    <RotateCcw />
                  </Button>
                  <Button
                    variant="paper"
                    size="icon"
                    aria-label={`${t("st.rotation")} +15°`}
                    onClick={() =>
                      dispatch({
                        type: "sticker/update",
                        id: selected.id,
                        patch: { rotation: selected.rotation + 15 },
                      })
                    }
                  >
                    <RotateCw />
                  </Button>
                  <Button
                    variant="ghost"
                    className="ms-auto text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => {
                      dispatch({ type: "sticker/delete", id: selected.id });
                      setSelectedId(null);
                    }}
                  >
                    <Trash2 aria-hidden="true" />
                    {t("st.remove")}
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{t("st.selectHint")}</p>
            )}
          </Panel>

          <Panel title={t("st.collection")}>
            <div className="grid grid-cols-4 gap-2">
              {STICKERS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => place(s.id)}
                  aria-label={t("st.add", { name: t(s.label) })}
                  title={t(s.label)}
                  className={`grid place-items-center overflow-hidden rounded-xl p-1.5 transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-[-4deg] ${s.icon ? "" : "col-span-2"}`}
                >
                  <StickerArt def={s} className={s.icon ? "scale-[0.62]" : "scale-[0.8]"} />
                </button>
              ))}
            </div>
          </Panel>

          <Panel title={t("st.upload")} action={<ClearBadge />}>
            {canUpload ? (
              <div className="space-y-4">
                <Notice title={t("prototype.label")}>{t("st.uploadNote")}</Notice>
                <input
                  ref={fileRef}
                  type="file"
                  accept={ACCEPTED.join(",")}
                  className="sr-only"
                  onChange={onFile}
                  aria-label={t("st.uploadButton")}
                />
                <Button variant="paper" className="w-full" onClick={() => fileRef.current?.click()}>
                  <ImagePlus aria-hidden="true" />
                  {t("st.uploadButton")}
                </Button>
                {uploadError ? (
                  <p role="alert" className="text-sm text-destructive">
                    {uploadError}
                  </p>
                ) : null}
                {uploads.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {uploads.map((src) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => place("custom", src)}
                        aria-label={t("st.add", { name: t("st.custom") })}
                        className="rounded-2xl transition-transform hover:-translate-y-0.5"
                      >
                        <StickerArt customSrc={src} className="size-14" />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <LockedHint />
            )}
          </Panel>
        </aside>
      </div>
    </>
  );
}
