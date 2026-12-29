import { CircleUserRound, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import MobileNavLinks from "./MobileNavLinks";
import { useSesion } from "@/auth/SesionContext";
import { useIdioma } from "@/i18n/IdiomaContext";
import { useState } from "react";

export default function MobileNav() {
  const { t } = useIdioma();
  const { isAuthenticated, login, email } = useSesion();
  const [abierto, setAbierto] = useState(false);

  return (
    <Sheet open={abierto} onOpenChange={setAbierto}>
      <SheetTrigger aria-label={t.nav.abrirMenu} className="p-1.5">
        <Menu/>
      </SheetTrigger>
      <SheetContent className="gap-3 py-4">
        <SheetTitle className="flex items-center gap-2 px-5 pr-12 font-bold">
          {isAuthenticated ? (
            <>
              <CircleUserRound className="shrink-0 text-primary"/>
              <span className="truncate">{email}</span>
            </>
          ) : t.nav.bienvenida}
        </SheetTitle>
        <Separator/>
        {isAuthenticated ? (
          <MobileNavLinks alNavegar={() => setAbierto(false)}/>
        ) : (
          <Button onClick={login} className="mx-5 font-bold">{t.nav.iniciarSesion}</Button>
        )}
      </SheetContent>
    </Sheet>
  )
}
