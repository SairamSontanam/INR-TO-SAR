import Card from "@/components/Card";
import PageHeader from "@/components/PageHeader";
import ComingSoon from "@/components/ComingSoon";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="India and Saudi Arabia gold, side by side."
      />

      <div className="space-y-4">
        <Card>
          <p className="text-xs uppercase tracking-wide text-ink/50 dark:text-paper/50">
            India
          </p>
          <div className="mt-2 flex items-baseline justify-between">
            <div>
              <p className="text-xs text-ink/50 dark:text-paper/50">
                Gold 24K / gram
              </p>
              <p className="font-display text-2xl font-semibold tabular-nums">
                ₹ —
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-ink/50 dark:text-paper/50">
                Daily change
              </p>
              <p className="tabular-nums text-sm">—</p>
            </div>
          </div>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-wide text-ink/50 dark:text-paper/50">
            Riyadh, Saudi Arabia
          </p>
          <div className="mt-2 flex items-baseline justify-between">
            <div>
              <p className="text-xs text-ink/50 dark:text-paper/50">
                Gold 24K / gram
              </p>
              <p className="font-display text-2xl font-semibold tabular-nums">
                SAR —
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-ink/50 dark:text-paper/50">
                Daily change
              </p>
              <p className="tabular-nums text-sm">—</p>
            </div>
          </div>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-wide text-ink/50 dark:text-paper/50">
            Exchange rate
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="text-xs text-ink/50 dark:text-paper/50">1 SAR =</p>
              <p className="tabular-nums font-medium">₹ —</p>
            </div>
            <div>
              <p className="text-xs text-ink/50 dark:text-paper/50">1 INR =</p>
              <p className="tabular-nums font-medium">SAR —</p>
            </div>
          </div>
        </Card>

        <Card className="border-gold/40">
          <p className="text-xs uppercase tracking-wide text-gold-deep dark:text-gold-bright">
            Cross-market comparison · price-only
          </p>
          <div className="mt-2 space-y-1 text-sm">
            <div className="flex justify-between">
              <span>India price</span>
              <span className="tabular-nums">₹ — /g</span>
            </div>
            <div className="flex justify-between">
              <span>Saudi price, converted</span>
              <span className="tabular-nums">₹ — /g</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>Difference</span>
              <span className="tabular-nums">₹ — (—%)</span>
            </div>
          </div>
          <p className="mt-2 text-xs text-ink/50 dark:text-paper/50">
            Cheaper market: —
          </p>
        </Card>

        <ComingSoon
          phase="Live data arrives in Phase 2 and 3"
          description="This screen is wired up and ready — real India and Saudi gold prices, plus the INR/SAR rate, will start flowing in once we connect the data APIs."
        />
      </div>
    </>
  );
}
