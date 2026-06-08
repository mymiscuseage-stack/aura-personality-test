import { AppShell } from "@/components/layouts/app-shell";
import { PlaceholderPanel } from "@/components/ui/placeholder-panel";

export default function ResultPdfPage() {
  return (
    <AppShell title="PDF Export" description="Presentation page for generated PDF result artifact.">
      <PlaceholderPanel
        title="PDF Contract"
        points={[
          "PDF must use stored result payload, never random live AI text",
          "Supports cover page, summary, score breakdown, strengths, blind spots, roadmap, and action plan"
        ]}
      />
    </AppShell>
  );
}
