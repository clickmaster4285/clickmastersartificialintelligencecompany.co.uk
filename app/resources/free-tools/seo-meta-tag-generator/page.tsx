// /resources/free-tools/seo-meta-tag-generator: content in ../_data/hub-tools.ts ("serp-preview"), layout in ../_components/hub/ToolPage.tsx.
import ToolPage, { toolPageMetadata } from "../_components/hub/ToolPage";
import SerpPreviewTool from "../_components/hub/SerpPreviewTool";
import SerpGuide from "../_components/hub/SerpGuide";

export const metadata = toolPageMetadata("serp-preview");

export default function Page() {
  return (
    <ToolPage id="serp-preview" guide={<SerpGuide />}>
      <SerpPreviewTool />
    </ToolPage>
  );
}
