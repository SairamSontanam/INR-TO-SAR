import PageHeader from "@/components/PageHeader";
import ComingSoon from "@/components/ComingSoon";

export default function HistoryPage() {
  return (
    <>
      <PageHeader title="History" subtitle="Every price we've recorded." />
      <ComingSoon
        phase="Built in Phase 5"
        description="Once the database is connected, every observation gets stored here — browsable, and exportable as CSV."
      />
    </>
  );
}
