import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import { Header, Footer, FloatingTelegram } from "@/components/site";
import appCss from "../styles.css?url";
import { useTypograf } from "@/hooks/use-typograf";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md rounded-[2rem] border bg-card/70 p-8 text-center">
        <p className="font-display text-7xl italic text-amber">404</p>
        <h1 className="mt-4 font-display text-3xl text-foreground">Такой тропинки нет</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Возможно, адрес изменился или в нём опечатка. Вернитесь на главную и продолжите оттуда.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center min-h-11 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground glow transition-colors hover:bg-primary/90"
          >
            На главную
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md rounded-[2rem] border bg-card/70 p-8 text-center">
        <p className="font-display text-5xl italic text-amber" aria-hidden>❄</p>
        <h1 className="mt-4 font-display text-3xl text-foreground">
          Страница не загрузилась
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Что-то пошло не так. Попробуйте обновить страницу или вернуться на главную.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center min-h-11 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground glow transition-colors hover:bg-primary/90"
          >
            Попробовать ещё раз
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center min-h-11 rounded-full border border-primary/50 px-6 py-3 font-medium text-foreground transition-colors hover:bg-primary/10"
          >
            На главную
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Север помнит · ручной массаж" },
      { name: "description", content: "Пространство ручного массажа и заботы Александры Суворовой." },
      { property: "og:title", content: "Север помнит · ручной массаж" },
      { property: "og:description", content: "Пространство ручного массажа и заботы Александры Суворовой." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ru_RU" },
      { property: "og:site_name", content: "Север помнит" },
      { name: "theme-color", content: "#272a22" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "Север помнит" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useTypograf();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative isolate min-h-screen overflow-x-clip">
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Header />
        <main className="relative z-10 pb-16 md:pb-0"><Outlet /></main>
        <Footer />
        <FloatingTelegram />
      </div>
    </QueryClientProvider>
  );
}
