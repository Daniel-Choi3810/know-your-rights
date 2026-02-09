import { PageLayout } from "@/components/Layout/PageLayout";
import { useT } from "@/lib/i18n";
import { ROUTES } from "@/lib/routes";

export default function QrPage() {
  const t = useT();

  return (
    <PageLayout>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 py-8 text-center sm:max-w-2xl sm:px-6">
        <h1 className="text-xl font-semibold">Know Your Rights</h1>
        <p className="mt-2 text-sm">
          <strong>
            <i>OFFLINE. PRIVATE. EDUCATIONAL.</i>
          </strong>
        </p>

        <img
          src="/qr/qr-code.png"
          alt="QR code linking to Know Your Rights"
          className="mx-auto mt-6 w-full max-w-[320px] h-auto"
        />

        <p className="mt-4 text-sm text-muted-foreground">
          Scan for step-by-step guidance on what to do and what to say.
        </p>

        <a
          href={ROUTES.home}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-black px-5 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Open the Know Your Rights app
        </a>

        <a
          href="/qr/qr-code.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-sm underline"
        >
          Download printable PDF
        </a>

        <section className="mt-8 border-t border-border/50 pt-6 text-left mx-auto max-w-[420px]">
          <h2 className="text-sm font-semibold text-center">
            Save this as an app (optional)
          </h2>
          <p className="mt-1 text-sm text-muted-foreground text-center">
            Saving it lets the app work offline.
          </p>

          <div className="mt-4">
            <div className="text-sm font-semibold">On iPhone</div>
            <ol className="mt-2 list-decimal list-inside text-sm space-y-1">
              <li>Open in Safari</li>
              <li>Tap the Share button</li>
              <li>
                <em>Add to Home Screen</em>
              </li>
            </ol>
          </div>

          <div className="mt-4">
            <div className="text-sm font-semibold">On Android</div>
            <ol className="mt-2 list-decimal list-inside text-sm space-y-1">
              <li>Open in Chrome</li>
              <li>Tap the menu (⋮)</li>
              <li>
                <em>Add to Home screen</em>
              </li>
            </ol>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
