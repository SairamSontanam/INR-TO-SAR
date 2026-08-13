import Card from "@/components/Card";

export default function ComingSoon({
  phase,
  description,
}: {
  phase: string;
  description: string;
}) {
  return (
    <Card className="text-sm text-ink/70 dark:text-paper/70">
      <p className="font-medium text-gold-deep dark:text-gold-bright">
        {phase}
      </p>
      <p className="mt-1">{description}</p>
    </Card>
  );
}
