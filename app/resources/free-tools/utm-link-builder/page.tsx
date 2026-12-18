// /resources/free-tools/utm-link-builder: content in ../_data/hub-tools.ts ("utm-builder"), layout in ../_components/hub/ToolPage.tsx.
import ToolPage, { toolPageMetadata } from "../_components/hub/ToolPage";
import UtmBuilderTool from "../_components/hub/UtmBuilderTool";
import UtmGuide from "../_components/hub/UtmGuide";

export const metadata = toolPageMetadata("utm-builder");

export default function Page() {
  return (
    <ToolPage id="utm-builder" guide={<UtmGuide />}>
      <UtmBuilderTool />
    </ToolPage>
  );
}
