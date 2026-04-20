import { StorysmithWorkbench } from "@/components/storysmith-workbench";
import { buildLocalStoryResult } from "@/lib/story-service";
import { storyRequestDefaults } from "@/schemas/story";

export default function HomePage() {
  const initialResult = buildLocalStoryResult(storyRequestDefaults);

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        <StorysmithWorkbench initialRequest={storyRequestDefaults} initialResult={initialResult} />
      </div>
    </main>
  );
}
