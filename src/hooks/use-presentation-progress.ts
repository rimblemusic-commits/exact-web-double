import { useEffect, useMemo, useState } from "react";
import { siteConfig, type ChapterId } from "@/config/site";

const STORAGE_KEY = "vershina-presentation-v1";
const chapterIds = siteConfig.navigation.map((item) => item.id);
// Keep the original offer-unlock requirements when adding this presentation chapter.
const requiredChapters = chapterIds.filter((id) => id !== "community").slice(0, 7);

export function usePresentationProgress() {
  const [activeChapter, setActiveChapter] = useState<ChapterId>("gates");
  const [visited, setVisited] = useState<ChapterId[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setVisited(parsed.filter((id): id is ChapterId => typeof id === "string" && chapterIds.includes(id as ChapterId)));
        }
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(visited));
  }, [loaded, visited]);

  useEffect(() => {
    const sections = chapterIds.map((id) => document.getElementById(id)).filter((section): section is HTMLElement => Boolean(section));
    const activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && chapterIds.includes(entry.target.id as ChapterId)) {
            setActiveChapter(entry.target.id as ChapterId);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    const visitedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && chapterIds.includes(entry.target.id as ChapterId)) {
            const id = entry.target.id as ChapterId;
            setVisited((current) => current.includes(id) ? current : [...current, id]);
          }
        }
      },
      { threshold: 0.12 },
    );
    sections.forEach((section) => {
      activeObserver.observe(section);
      visitedObserver.observe(section);
    });
    return () => {
      activeObserver.disconnect();
      visitedObserver.disconnect();
    };
  }, []);

  const unlocked = requiredChapters.every((id) => visited.includes(id));
  const nextChapterId = useMemo(() => requiredChapters.find((id) => !visited.includes(id)) ?? "decision", [visited]);

  return { activeChapter, unlocked, nextChapterId };
}
