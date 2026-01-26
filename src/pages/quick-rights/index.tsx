import { PageLayout } from "@/components/Layout/PageLayout";

export function QuickRightsPage() {
  return (
    <PageLayout>
      <header className="sticky top-0 z-10 border-b border-border bg-background">
        <div className="mx-auto max-w-md px-4 py-4 sm:max-w-2xl sm:px-6">
          <h1 className="text-xl font-semibold text-foreground">Quick Rights</h1>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-md px-4 py-6 sm:max-w-2xl sm:px-6">
        <p className="text-muted-foreground">
          Essential rights information when you need it most.
        </p>
      </main>
    </PageLayout>
  );
}
