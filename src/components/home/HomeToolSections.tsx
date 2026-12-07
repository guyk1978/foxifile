import ToolGrid from "@/components/home/ToolGrid";
import { allTools } from "@/config/tools";

export default function HomeToolSections() {
  return <ToolGrid items={allTools} />;
}