import ThemeToggle from "@/components/ThemeToggle";

export default function TopBar() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border-light bg-paper/90 px-4 py-3 backdrop-blur dark:border-border-dark dark:bg-ink/90">
      <div className="flex items-baseline gap-2">
        <span className="font-display text-lg font-semibold tracking-tight text-gold-deep dark:text-gold-bright">
          Gold Tracker
        </span>
        <span className="text-xs text-ink/50 dark:text-paper/50">
          India ↔ Saudi Arabia
        </span>
      </div>
      <ThemeToggle />
    </header>
  );
}
