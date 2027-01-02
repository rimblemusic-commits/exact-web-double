-- Read-only regression: evaluate the installed policies against synthetic rows.
-- No archive records or storage objects are created. Every result must pass.
WITH policies AS (
  SELECT policyname, qual FROM pg_policies
  WHERE schemaname = 'storage' AND tablename = 'objects'
    AND policyname IN ('media_public', 'media_read')
), checks AS (
  SELECT policyname, is_admin, query_to_xml(
    $fixture$
    WITH cases(id, name, photo_path, status, consent, privacy_reviewed) AS (
      VALUES (1, 'unrelated.webp', '1/photo.webp', 'published', true, true),
             (2, 'hidden', '2/photo.webp', 'hidden', true, true),
             (3, 'no consent', '3/photo.webp', 'published', false, true),
             (4, 'not reviewed', '4/photo.webp', 'published', true, false),
             (5, 'draft', '5/photo.webp', 'draft', true, true),
             (6, '6/photo.webp', '6/photo.webp', 'published', true, true)
    ), case_evidence(case_id, path) AS (
      VALUES (1, '1/evidence.webp'), (2, '2/evidence.webp'),
             (3, '3/evidence.webp'), (4, '4/evidence.webp')
    ), objects(label, bucket_id, name, public_expected) AS (
      VALUES ('published photo', 'case-media', '1/photo.webp', true),
             ('published evidence', 'case-media', '1/evidence.webp', true),
             ('unrelated object matching student name', 'case-media', 'unrelated.webp', false),
             ('unlinked object despite name equals photo', 'case-media', 'orphan.webp', false),
             ('hidden photo', 'case-media', '2/photo.webp', false),
             ('hidden evidence', 'case-media', '2/evidence.webp', false),
             ('missing consent photo', 'case-media', '3/photo.webp', false),
             ('missing consent evidence', 'case-media', '3/evidence.webp', false),
             ('unreviewed photo', 'case-media', '4/photo.webp', false),
             ('unreviewed evidence', 'case-media', '4/evidence.webp', false),
             ('draft photo', 'case-media', '5/photo.webp', false),
             ('different bucket', 'other-bucket', '1/photo.webp', false)
    ) SELECT label, ($fixture$
    || replace(qual,
      '( SELECT has_role(( SELECT auth.uid() AS uid), ''admin''::app_role) AS has_role)',
      CASE WHEN is_admin THEN 'true' ELSE 'false' END)
    || ') = (public_expected OR ('
    || CASE WHEN is_admin AND policyname = 'media_read' THEN 'true' ELSE 'false' END
    || ' AND bucket_id = ''case-media'')) AS passed FROM objects',
    true, false, ''
  ) AS results
  FROM policies CROSS JOIN (VALUES (false), (true)) AS callers(is_admin)
  WHERE NOT is_admin OR policyname = 'media_read'
)
SELECT policyname, is_admin,
  cardinality(xpath('//passed', results)) AS scenarios,
  cardinality(xpath('//passed[text()="false"]', results)) AS failures
FROM checks;