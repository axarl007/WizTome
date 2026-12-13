import { useState } from "react";
import { stories } from "./data/artOfWarStories";
import { careerStories } from "./data/careerStories";
import type { CollectionId } from "./data/types";
import { HomeGrid } from "./components/HomeGrid";
import { CarouselViewer } from "./components/CarouselViewer";
import { LibraryHome } from "./components/LibraryHome";
import { PmApp } from "./pm/PmApp";
import { go, useHashPath } from "./router";

const COLLECTION_COPY: Record<CollectionId, { title: string; subtitle: string }> = {
  leaders: {
    title: "WizTome",
    subtitle:
      "The Art of War, retold as 13 short stories for business leaders. Tap a chapter, then swipe through.",
  },
  careers: {
    title: "WizTome",
    subtitle:
      "The same 13 lessons, retold for navigating your career. Tap a chapter, then swipe through.",
  },
};

function ArtOfWar({ collection }: { collection: CollectionId }) {
  const [activeChapter, setActiveChapter] = useState<number | null>(null);
  const collectionStories = collection === "careers" ? careerStories : stories;
  const activeStory = collectionStories.find((story) => story.chapter === activeChapter) ?? null;
  const { title, subtitle } = COLLECTION_COPY[collection];

  return (
    <div className="min-h-screen bg-neutral-950">
      <HomeGrid
        stories={collectionStories}
        onSelect={setActiveChapter}
        title={title}
        subtitle={subtitle}
        onBack={() => go("/")}
      />
      {activeStory && (
        <CarouselViewer story={activeStory} onClose={() => setActiveChapter(null)} />
      )}
    </div>
  );
}

function App() {
  const path = useHashPath();

  if (path === "/pm" || path.startsWith("/pm/")) return <PmApp path={path} />;
  if (path === "/aow/leaders") return <ArtOfWar key="leaders" collection="leaders" />;
  if (path === "/aow/careers") return <ArtOfWar key="careers" collection="careers" />;
  return <LibraryHome />;
}

export default App;
