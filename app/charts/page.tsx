import PageHeader from "@/components/PageHeader";
import ComingSoon from "@/components/ComingSoon";

export default function ChartsPage() {
  return (
    <>
      <PageHeader title="Charts" subtitle="Interactive, touch-friendly history." />
      <ComingSoon
        phase="Built in Phase 6"
        description="Five charts — India gold, Saudi gold, INR/SAR, the converted comparison, and the price gap — with 1D to 1Y ranges plus a custom date picker. Tap any point to see the full breakdown for that moment."
      />
    </>
  );
}
