import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-muted-foreground md:flex-row">
        <div className="text-center md:text-left">
          <div className="font-bold tracking-tight text-foreground">Заргаров Виталий Игоревич</div>
          <div className="text-muted-foreground">ИНН 025610813129</div>
        </div>
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
          <Link to="/offer" className="transition-colors hover:text-foreground">
            Оферта
          </Link>
          <div>© {new Date().getFullYear()} · Все права защищены</div>
        </div>
      </div>
    </footer>
  );
}