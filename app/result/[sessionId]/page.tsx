import { AppShell } from "@/components/layouts/app-shell";
import { PlaceholderPanel } from "@/components/ui/placeholder-panel";

export default function ResultDetailPage() {
  return (
    <AppShell title="Result Detail" description="Result page backed by stored scoring output and AI interpretation.">
      <PlaceholderPanel
        title="Result Composition"
        points={[
          "Fixed scoring breakdown from scoring engine",
          "AI interpretation sections derived from stored result context",
          "PDF export and follow-up AI actions available from this page"
        ]}
      />
    </AppShell>
  );
}
