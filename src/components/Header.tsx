import { useLocation } from "preact-iso";

export function Header() {
  const { url } = useLocation();

  return (
    <header>
      <nav>
        <a href="/" class={`${url == "/" && "active"}`}>
          Home
        </a>
        <a href="/scenarios" class={url == "/scenarios" && "active"}>
          Scenarios
        </a>
        <a href="/quick-rights" class={url == "/quick-rights" && "active"}>
          Quick Rights
        </a>
        <a href="/resources" class={url == "/resources" && "active"}>
          Resources
        </a>
        <a href="/settings" class={url == "/settings" && "active"}>
          Settings
        </a>
      </nav>
    </header>
  );
}
