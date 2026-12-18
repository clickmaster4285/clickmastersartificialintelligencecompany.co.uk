// /resources/free-tools/ai-automation-roi-calculator: content in ../_data/hub-tools.ts ("ai-roi"), layout in ../_components/hub/ToolPage.tsx.
import ToolPage, { toolPageMetadata } from "../_components/hub/ToolPage";
import AiRoiTool from "../_components/hub/AiRoiTool";
import RoiGuide from "../_components/hub/RoiGuide";

export const metadata = toolPageMetadata("ai-roi");

export default function Page() {
  return (
    <ToolPage id="ai-roi" guide={<RoiGuide />}>
      <AiRoiTool />
    </ToolPage>
  );
}
