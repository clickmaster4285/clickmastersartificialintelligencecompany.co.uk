// /resources/free-tools/schema-markup-generator: content in ../_data/hub-tools.ts ("schema-generator"), layout in ../_components/hub/ToolPage.tsx.
import ToolPage, { toolPageMetadata } from "../_components/hub/ToolPage";
import SchemaTool from "../_components/hub/SchemaTool";
import SchemaGuide from "../_components/hub/SchemaGuide";

export const metadata = toolPageMetadata("schema-generator");

export default function Page() {
  return (
    <ToolPage id="schema-generator" guide={<SchemaGuide />}>
      <SchemaTool />
    </ToolPage>
  );
}
