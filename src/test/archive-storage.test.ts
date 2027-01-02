import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync(
  "drizzle/migrations/0002_bind_archive_media_to_exact_published_case.sql",
  "utf8",
);

describe("Archive media access regression", () => {
  for (const policy of ["media_public", "media_read"]) {
    it(`${policy} binds both media paths to the actual storage object`, () => {
      const statement = migration.split(";").find((sql) => sql.includes(`ALTER POLICY ${policy} `));
      expect(statement).toBeDefined();
      expect(statement).toContain("c.photo_path = storage.objects.name");
      expect(statement).toContain("e.path = storage.objects.name");
      expect(statement?.match(/c.status = 'published' AND c.consent AND c.privacy_reviewed/g)).toHaveLength(2);
      expect(statement).toContain("bucket_id = 'case-media'");
    });
  }
  it("retains authenticated administrator access without granting it to guests", () => {
    const statements = migration.split(";");
    expect(statements.find((sql) => sql.includes("ALTER POLICY media_read "))).toContain(
      "public.has_role((SELECT auth.uid()), 'admin')",
    );
    expect(statements.find((sql) => sql.includes("ALTER POLICY media_public "))).not.toContain("has_role");
  });
});