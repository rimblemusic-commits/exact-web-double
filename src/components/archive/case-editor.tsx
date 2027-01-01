import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { saveCase, saveEvidence, deleteEvidence } from "@/lib/archive.functions";
import { statuses, type Dossier, type Evidence, caseSchema } from "@/lib/archive";
import { DossierPage } from "./dossier-page";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
const fields = [
  ["name", "Имя или псевдоним"],
  ["title", "Заголовок истории"],
  ["category", "Категория"],
  ["period", "Период"],
  ["result_type", "Тип результата"],
  ["start_situation", "Стартовая ситуация"],
  ["difficulties", "Сложности"],
  ["actions", "Действия ученика"],
  ["strategy", "Стратегия"],
  ["story", "Полная история"],
  ["result", "Итоговый результат"],
] as const;
export function CaseEditor({ record, onClose }: { record: Dossier; onClose: () => void }) {
  const [draft, setDraft] = useState(record);
  const [preview, setPreview] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const qc = useQueryClient();
  const save = useServerFn(saveCase);
  const evidenceSave = useServerFn(saveEvidence);
  const evidenceDelete = useServerFn(deleteEvidence);
  const refresh = async () => {
    await qc.invalidateQueries({ queryKey: ["archive"] });
  };
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: async () => {
      await refresh();
      setMessage("Досье сохранено.");
    },
    onError: (e) => setMessage(e.message),
  });
  const materialMutation = useMutation({
    mutationFn: evidenceSave,
    onError: (e) => setMessage(e.message),
  });
  const removeMutation = useMutation({
    mutationFn: evidenceDelete,
    onError: (e) => setMessage(e.message),
  });
  async function upload(file: File, photo: boolean) {
    setMessage("");
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 10 * 1024 * 1024
    ) {
      setMessage("Нужна картинка JPEG, PNG или WebP до 10 МБ.");
      return;
    }
    setUploading(true);
    try {
      let output = file;
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 2200 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/webp", 0.9),
      );
      if (blob) output = new File([blob], "material.webp", { type: "image/webp" });
      const path = `${draft.id}/${crypto.randomUUID()}.webp`;
      const { error } = await supabase.storage
        .from("case-media")
        .upload(path, output, { contentType: output.type });
      if (error) throw new Error("Не удалось загрузить файл.");
      const { data, error: signError } = await supabase.storage
        .from("case-media")
        .createSignedUrl(path, 300);
      if (signError) throw new Error("Не удалось открыть файл.");
      if (photo) {
        const updated = { ...draft, photo_path: path, photo_url: data.signedUrl };
        await mutation.mutateAsync({
          data: caseSchema.parse({ ...updated, status: draft.status }),
        });
        setDraft(updated);
      } else {
        const e = {
          id: crypto.randomUUID(),
          case_id: draft.id,
          path,
          caption: "",
          position: draft.evidence.length,
          url: data.signedUrl,
        };
        await materialMutation.mutateAsync({
          data: {
            id: e.id,
            case_id: e.case_id,
            path: e.path,
            caption: e.caption,
            position: e.position,
          },
        });
        setDraft((d) => ({
          ...d,
          evidence: [...d.evidence, { ...e, position: d.evidence.length }],
        }));
        await refresh();
      }
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Не удалось загрузить файл.");
    } finally {
      setUploading(false);
    }
  }
  async function saveMaterial(e: Evidence) {
    try {
      await materialMutation.mutateAsync({
        data: {
          id: e.id,
          case_id: e.case_id,
          path: e.path,
          caption: e.caption,
          position: e.position,
        },
      });
      await refresh();
      setMessage("Подпись сохранена.");
    } catch {
      setMessage("Не удалось сохранить подпись.");
    }
  }
  async function move(index: number, delta: number) {
    const items = [...draft.evidence];
    const a = items[index],
      b = items[index + delta];
    if (!a || !b) return;
    items[index] = b;
    items[index + delta] = a;
    const ordered = items.map((e, i) => ({ ...e, position: i }));
    try {
      for (const e of ordered)
        await materialMutation.mutateAsync({
          data: {
            id: e.id,
            case_id: e.case_id,
            path: e.path,
            caption: e.caption,
            position: e.position,
          },
        });
      setDraft((d) => ({ ...d, evidence: ordered }));
      await refresh();
    } catch {
      setMessage("Не удалось изменить порядок.");
    }
  }
  return (
    <div>
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-line-strong bg-background/95 px-5 py-5 backdrop-blur">
        <h2 className="font-display text-sm uppercase">
          Досье / {String(draft.number).padStart(3, "0")}
        </h2>
        <div className="flex gap-4 text-xs">
          <button onClick={() => setPreview(true)}>Предпросмотр</button>
          <button
            onClick={() => {
              if (!window.confirm("Закрыть редактор? Несохранённые изменения будут потеряны."))
                return;
              onClose();
            }}
          >
            Закрыть редактор
          </button>
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setMessage("");
          const parsed = caseSchema.safeParse(draft);
          if (!parsed.success) {
            setMessage("Проверьте номер и длину заполненных полей.");
            return;
          }
          mutation.mutate({ data: parsed.data });
        }}
        className="mx-auto max-w-5xl px-5 py-8"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="text-xs text-chrome-mid">
            Номер (001–105)
            <input
              className="archive-field mt-3"
              type="number"
              min={1}
              max={105}
              required
              value={draft.number}
              onChange={(e) => setDraft({ ...draft, number: Number(e.target.value) })}
            />
          </label>
          <label className="text-xs text-chrome-mid">
            Статус
            <select
              className="archive-field mt-3"
              value={draft.status}
              onChange={(e) => setDraft({ ...draft, status: e.target.value })}
            >
              {Object.entries(statuses).map(([key, label]) => (
                <option value={key} key={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          {fields.map(([key, label], index) => (
            <label
              key={key}
              className={`text-xs text-chrome-mid ${index >= 5 ? "sm:col-span-2" : ""}`}
            >
              {label}
              {index >= 5 ? (
                <textarea
                  className="archive-field mt-3 min-h-32"
                  maxLength={key === "story" ? 50000 : 20000}
                  value={draft[key]}
                  onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                />
              ) : (
                <input
                  className="archive-field mt-3"
                  maxLength={key === "title" ? 250 : 100}
                  value={draft[key]}
                  onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                />
              )}
            </label>
          ))}
        </div>
        <div className="my-10 grid gap-4 border-y border-line-strong py-7 text-sm">
          {(
            [
              ["featured", "Выделить в галерее"],
              ["verified", "Подтверждение проверено администратором вручную"],
              ["consent", "Получено разрешение участника на публикацию имени, фото и материалов"],
              ["privacy_reviewed", "Удалены реквизиты, персональные и конфиденциальные данные"],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={draft[key]}
                onChange={(e) => setDraft({ ...draft, [key]: e.target.checked })}
                className="mt-1 size-4 shrink-0 accent-primary"
              />
              {label}
            </label>
          ))}
          <p className="text-xs leading-6 text-muted-foreground">
            Статус не подтверждает результат автоматически. Отмечайте проверку вручную только после
            изучения материалов.
          </p>
        </div>
        <button
          type="submit"
          disabled={mutation.isPending || uploading}
          className="metal-cta px-7 py-4 text-xs uppercase disabled:opacity-40"
        >
          {mutation.isPending ? "Сохранение…" : "Сохранить досье"}
        </button>
        {message && (
          <p role="status" className="mt-5 text-sm leading-6 text-chrome-mid">
            {message}
          </p>
        )}
        <div className="mt-12 border-t border-line-strong pt-8">
          <h3 className="font-display text-xl">Фотография</h3>
          {draft.photo_url && (
            <img
              src={draft.photo_url}
              alt="Фотография ученика"
              className="mt-6 aspect-[4/3] max-h-64 object-contain"
            />
          )}
          <label className="mt-6 block text-xs text-muted-foreground">
            Загрузить фотографию
            <input
              aria-label="Загрузить фотографию"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              disabled={uploading}
              className="archive-field mt-3"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void upload(file, true);
                e.target.value = "";
              }}
            />
          </label>
        </div>
        <div className="mt-12 border-t border-line-strong pt-8">
          <h3 className="font-display text-xl">Доказательства</h3>
          <p className="mt-4 text-xs leading-6 text-muted-foreground">
            Изображения до 10 МБ. Перед загрузкой скройте банковские реквизиты, телефоны и данные
            третьих лиц. Файлы черновиков недоступны посетителям.
          </p>
          <label className="mt-6 block text-xs text-muted-foreground">
            Добавить материалы
            <input
              aria-label="Добавить материалы"
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              disabled={uploading}
              className="archive-field mt-3"
              onChange={async (e) => {
                const files = Array.from(e.target.files ?? []);
                e.target.value = "";
                for (const file of files) await upload(file, false);
              }}
            />
          </label>
          {uploading && (
            <p role="status" className="mt-4 text-xs">
              Загрузка и оптимизация изображения…
            </p>
          )}
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {draft.evidence.map((e, i) => (
              <div key={e.id} className="border border-line-strong p-4">
                <button
                  type="button"
                  aria-label={`Предпросмотр материала ${i + 1}`}
                  onClick={() => setPreview(true)}
                  className="w-full"
                >
                  <img
                    src={e.url}
                    alt={e.caption || `Материал ${i + 1}`}
                    className="aspect-[4/3] w-full object-contain"
                  />
                </button>
                <label className="mt-4 block text-xs">
                  Подпись материала {i + 1}
                  <input
                    maxLength={1000}
                    className="archive-field mt-3"
                    value={e.caption}
                    onChange={(ev) =>
                      setDraft((d) => ({
                        ...d,
                        evidence: d.evidence.map((x) =>
                          x.id === e.id ? { ...x, caption: ev.target.value } : x,
                        ),
                      }))
                    }
                  />
                </label>
                <div className="mt-4 flex flex-wrap gap-4 text-[11px]">
                  <button
                    type="button"
                    disabled={materialMutation.isPending}
                    onClick={() => void saveMaterial(e)}
                  >
                    Сохранить подпись
                  </button>
                  <button
                    type="button"
                    aria-label={`Материал ${i + 1} выше`}
                    disabled={i === 0 || materialMutation.isPending}
                    onClick={() => void move(i, -1)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    aria-label={`Материал ${i + 1} ниже`}
                    disabled={i === draft.evidence.length - 1 || materialMutation.isPending}
                    onClick={() => void move(i, 1)}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    disabled={removeMutation.isPending}
                    onClick={async () => {
                      if (!window.confirm("Удалить этот материал?")) return;
                      try {
                        const res = await removeMutation.mutateAsync({ data: { id: e.id } });
                        setDraft((d) => ({
                          ...d,
                          evidence: d.evidence.filter((x) => x.id !== e.id),
                        }));
                        await refresh();
                        if (!res.cleanup)
                          setMessage("Материал удалён из досье, но файл не удалось очистить.");
                      } catch {}
                    }}
                  >
                    Удалить материал
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </form>
      <Dialog open={preview} onOpenChange={setPreview}>
        <DialogContent className="h-[94dvh] w-[96vw] max-w-6xl overflow-auto border-line-strong bg-background p-0">
          <DialogTitle className="sr-only">Предпросмотр досье</DialogTitle>
          <DialogDescription className="sr-only">
            Закрытый просмотр перед публикацией
          </DialogDescription>
          <DossierPage dossier={draft} preview />
        </DialogContent>
      </Dialog>
    </div>
  );
}
