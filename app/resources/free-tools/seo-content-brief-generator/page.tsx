// /resources/free-tools/seo-content-brief-generator: content in ../_data/hub-tools.ts ("content-brief"), layout in ../_components/hub/ToolPage.tsx.
import ToolPage, { toolPageMetadata } from "../_components/hub/ToolPage";
import ContentBriefTool from "../_components/hub/ContentBriefTool";

export const metadata = toolPageMetadata("content-brief");

export default function Page() {
  return (
    <ToolPage id="content-brief">
      <ContentBriefTool />
    </ToolPage>
  );
}
