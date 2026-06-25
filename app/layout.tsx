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
      <body className="min-h-screen font-sans antialiased">
        <SiteHeader />
        <main>{children}</main>
        <footer className="border-t-2 border-ink bg-ink text-cream">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p className="font-semibold">ANM: быстрый выбор аниме под вечер, отпуск или эмоциональную перезагрузку.</p>
            <p className="text-cream/70">MVP на локальных JSON-данных.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
