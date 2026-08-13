import PageHeader from "@/components/PageHeader";
import ComingSoon from "@/components/ComingSoon";

export default function InvestmentPage() {
  return (
    <>
      <PageHeader
        title="Investment"
        subtitle="What your money would be worth today."
      />
      <ComingSoon
        phase="Built in Phase 7"
        description="Enter an amount, purchase date, purity, and market — see gold quantity, current value, and profit/loss, with the gold-price gain and the currency gain shown as two separate numbers."
      />
    </>
  );
}
