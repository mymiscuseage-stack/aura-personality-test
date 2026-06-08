import { AppShell } from "@/components/layouts/app-shell";
import { PlaceholderPanel } from "@/components/ui/placeholder-panel";

export default function TestSessionPage() {
  return (
    <AppShell title="Active Test Session" description="Question runner shell that saves answers incrementally via API.">
      <PlaceholderPanel
        title="Answer Lifecycle"
        points={[
          "Load question set from current test version",
          "Autosave each answer to /api/test/submit-answer",
          "Call /api/test/calculate after completion",
          "Trigger /api/result/generate after scoring completes"
        ]}
      />
    </AppShell>
  );
}
