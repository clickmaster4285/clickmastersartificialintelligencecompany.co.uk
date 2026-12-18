// /resources/free-tools/word-counter: content in ../_data/hub-tools.ts ("word-counter"), layout in ../_components/hub/ToolPage.tsx.
import ToolPage, { toolPageMetadata } from "../_components/hub/ToolPage";
import WordCounterTool from "../_components/hub/WordCounterTool";
import WordCounterGuide from "../_components/hub/WordCounterGuide";

export const metadata = toolPageMetadata("word-counter");

export default function Page() {
  return (
    <ToolPage id="word-counter" guide={<WordCounterGuide />}>
      <WordCounterTool />
    </ToolPage>
  );
}
