import { describe, it, expect } from "vitest";
import { archiveProgress, caseSchema, publicationError } from "@/lib/archive";
const draft = {
  id: "123e4567-e89b-42d3-a456-426614174000",
  number: 1,
  name: "",
  title: "",
  category: "",
  period: "",
  start_situation: "",
  actions: "",
  strategy: "",
  difficulties: "",
  result: "",
  result_type: "",
  story: "",
  photo_path: "",
  status: "draft" as const,
  verified: false,
  consent: false,
  privacy_reviewed: false,
  featured: false,
};
describe("Правила архива", () => {
  it("105 означает вместимость, не опубликованные истории", () => {
    expect(archiveProgress(0)).toBe(0);
    expect(archiveProgress(21)).toBe(20);
    expect(archiveProgress(105)).toBe(100);
  });
  it("номер ограничен 105 записями", () => {
    expect(caseSchema.safeParse({ ...draft, number: 106 }).success).toBe(false);
  });
  it("черновик может быть неполным", () => expect(publicationError(draft)).toBeNull());
  it("публикация требует согласия и проверки приватности", () =>
    expect(publicationError({ ...draft, status: "published" })).not.toBeNull());
  it("публикация требует настоящего заполненного досье", () =>
    expect(
      publicationError({ ...draft, status: "published", consent: true, privacy_reviewed: true }),
    ).not.toBeNull());
  it("публикация не присваивает подтверждение автоматически", () => {
    const c = {
      ...draft,
      status: "published" as const,
      consent: true,
      privacy_reviewed: true,
      name: "Имя",
      title: "История",
      result: "Результат",
      result_type: "Тип",
      story: "Путь",
      photo_path: `${draft.id}/photo.webp`,
    };
    expect(publicationError(c)).toBeNull();
    expect(caseSchema.parse(c).verified).toBe(false);
  });
});
