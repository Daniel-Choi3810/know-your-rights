import { useT } from "@/lib/i18n";

interface ContentLoadingProps {
  label?: string;
}

export function ContentLoading({ label }: ContentLoadingProps) {
  const t = useT();

  return (
    <p className="px-6 py-8 text-sm text-muted-foreground" role="status">
      {label ?? t("content.loading")}
    </p>
  );
}

interface ContentErrorProps {
  onRetry: () => void;
}

export function ContentError({ onRetry }: ContentErrorProps) {
  const t = useT();

  return (
    <div className="mx-auto max-w-md px-6 py-8 sm:max-w-2xl">
      <p className="text-sm text-foreground">{t("content.error")}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 motion-reduce:transition-none"
      >
        {t("content.retry")}
      </button>
    </div>
  );
}
