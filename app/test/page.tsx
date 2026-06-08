import { AppShell } from "@/components/layouts/app-shell";
import { PlaceholderPanel } from "@/components/ui/placeholder-panel";

export default function TestCatalogPage() {
  return (
    <AppShell title="Test Catalog" description="Entry point for selecting an available personality test.">
      <PlaceholderPanel
        title="Session Flow"
        points={[
          "Validate active access pass before session creation",
          "Create test session with linked test, user, and access pass",
          "Redirect user to /test/[sessionId] for answer submission"
        ]}
      />
    </AppShell>
  );
}
