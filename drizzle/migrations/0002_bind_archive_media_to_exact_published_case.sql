ALTER POLICY media_public ON storage.objects TO anon USING (
  bucket_id = 'case-media'
  AND (
    EXISTS (SELECT 1 FROM public.cases c WHERE c.photo_path = storage.objects.name AND c.status = 'published' AND c.consent AND c.privacy_reviewed)
    OR EXISTS (SELECT 1 FROM public.case_evidence e JOIN public.cases c ON c.id = e.case_id WHERE e.path = storage.objects.name AND c.status = 'published' AND c.consent AND c.privacy_reviewed)
  )
);
ALTER POLICY media_read ON storage.objects TO authenticated USING (
  bucket_id = 'case-media'
  AND (
    (SELECT public.has_role((SELECT auth.uid()), 'admin'))
    OR EXISTS (SELECT 1 FROM public.cases c WHERE c.photo_path = storage.objects.name AND c.status = 'published' AND c.consent AND c.privacy_reviewed)
    OR EXISTS (SELECT 1 FROM public.case_evidence e JOIN public.cases c ON c.id = e.case_id WHERE e.path = storage.objects.name AND c.status = 'published' AND c.consent AND c.privacy_reviewed)
  )
);