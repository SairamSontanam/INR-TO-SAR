import PageHeader from "@/components/PageHeader";
import ComingSoon from "@/components/ComingSoon";

export default function ComparePage() {
  return (
    <>
      <PageHeader
        title="Compare"
        subtitle="Any date vs today, or any two dates."
      />
      <ComingSoon
        phase="Built in Phase 6"
        description="Pick a historical date and see it against today — or pick two arbitrary dates — with gold price return, currency return, and combined return shown separately."
      />
    </>
  );
}
