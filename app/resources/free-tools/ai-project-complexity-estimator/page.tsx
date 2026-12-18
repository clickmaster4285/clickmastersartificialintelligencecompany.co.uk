// /resources/free-tools/ai-project-complexity-estimator: content in ../_data/hub-tools.ts ("ai-complexity"), layout in ../_components/hub/ToolPage.tsx.
import ToolPage, { toolPageMetadata } from "../_components/hub/ToolPage";
import AiComplexityTool from "../_components/hub/AiComplexityTool";
import ComplexityGuide from "../_components/hub/ComplexityGuide";

export const metadata = toolPageMetadata("ai-complexity");

export default function Page() {
  return (
    <ToolPage id="ai-complexity" guide={<ComplexityGuide />}>
      <AiComplexityTool />
    </ToolPage>
  );
}
