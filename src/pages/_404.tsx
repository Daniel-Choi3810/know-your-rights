import { PageLayout } from "@/components/Layout/PageLayout";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";

// pages/not-found/NotFoundPage.tsx
export function NotFoundPage() {
  const { go } = useNavigate();

  return (
    <PageLayout>
      <div className="px-4 py-8 space-y-4">
        <h1 className="text-lg font-semibold">We can’t find that page</h1>
        <p className="text-sm text-muted-foreground">
          The link may be outdated or incomplete.
        </p>

        <div className="flex flex-col gap-3 pt-4">
          <button onClick={() => go(ROUTES.home)} className="btn-primary">
            Go to Home
          </button>
          <button
            onClick={() => go(ROUTES.situations)}
            className="btn-secondary"
          >
            Search situations
          </button>
        </div>
      </div>
    </PageLayout>
  );
}
