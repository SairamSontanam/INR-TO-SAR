import PageHeader from "@/components/PageHeader";
import ComingSoon from "@/components/ComingSoon";

export default function LivePage() {
  return (
    <>
      <PageHeader title="Live" subtitle="India vs Riyadh, right now." />
      <ComingSoon
        phase="Built in Phase 4"
        description="A prominent live comparison card with last-updated timestamps in both timezones (Asia/Kolkata and Asia/Riyadh), and a clear Live / Delayed badge — never a fake 'live' indicator."
      />
    </>
  );
}
