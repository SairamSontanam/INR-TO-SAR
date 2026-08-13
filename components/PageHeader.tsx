export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-4">
      <h1 className="font-display text-2xl font-semibold tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-1 text-sm text-ink/60 dark:text-paper/60">
          {subtitle}
        </p>
      )}
    </div>
  );
}
