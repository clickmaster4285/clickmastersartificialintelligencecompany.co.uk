// /resources/free-tools/ai-readiness-assessment: content in ../_data/hub-tools.ts ("ai-readiness"), layout in ../_components/hub/ToolPage.tsx.
import ToolPage, { toolPageMetadata } from "../_components/hub/ToolPage";
import AiReadinessTool from "../_components/hub/AiReadinessTool";
import ReadinessGuide from "../_components/hub/ReadinessGuide";

export const metadata = toolPageMetadata("ai-readiness");

export default function Page() {
  return (
    <ToolPage id="ai-readiness" guide={<ReadinessGuide />}>
      <AiReadinessTool />
    </ToolPage>
  );
}
