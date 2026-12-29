import { useIdioma } from '@/i18n/IdiomaContext';

export default function Footer() {
  const { t } = useIdioma();
  return (
    <footer className="border-t bg-card py-6">
        <div className="container mx-auto flex flex-col gap-2 px-4 text-sm
                        text-muted-foreground sm:flex-row sm:justify-between">
            <span>© 2026 Edgar De León Ortega</span>
            <a href="https://github.com/degar098/app-itz-asistente-mapache-frontend"
                className="underline underline-offset-4 hover:text-foreground">
                {t.nav.codigo}
            </a>
        </div>
    </footer>
  )
}
