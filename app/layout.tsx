import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANM | Аниме под настроение",
  description: "Авторские рекомендации аниме по вайбу, жанру, темпу и уровню входа."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border bg-bg/65 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p className="font-semibold text-text">ANM: быстрый выбор аниме под вечер, отпуск или эмоциональную перезагрузку.</p>
            <p>MVP на локальных JSON-данных.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
