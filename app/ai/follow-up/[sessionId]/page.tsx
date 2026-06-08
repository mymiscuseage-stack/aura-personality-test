import { AppShell } from "@/components/layouts/app-shell";
import { PlaceholderPanel } from "@/components/ui/placeholder-panel";

export default function FollowUpPage() {
  return (
    <AppShell title="AI Follow-Up" description="Contextual follow-up Q&A using stored session result and AI logging.">
      <PlaceholderPanel
        title="Guardrails"
        points={[
          "AI answers are contextual guidance, not source-of-truth scoring",
          "All prompts and responses should be logged in AiLog",
          "Use result summary and scoring breakdown as context"
        ]}
      />
    </AppShell>
  );
}
