import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import ThemeToggle from "@/components/ThemeToggle";
import ComingSoon from "@/components/ComingSoon";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" />
      <div className="space-y-4">
        <Card className="flex items-center justify-between">
          <div>
            <p className="font-medium">Appearance</p>
            <p className="text-xs text-ink/50 dark:text-paper/50">
              Light or dark theme
            </p>
          </div>
          <ThemeToggle />
        </Card>

        <ComingSoon
          phase="More settings arrive as each phase is built"
          description="Default gold purity, default currency, update frequency, and notification preferences will appear here once their underlying features exist."
        />
      </div>
    </>
  );
}
