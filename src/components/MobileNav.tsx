import { CircleUserRound, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import MobileNavLinks from "./MobileNavLinks";
import { useSesion } from "@/auth/SesionContext";
import { useState } from "react";

export default function MobileNav() {
  const { isAuthenticated, login, email } = useSesion();
  const [abierto, setAbierto] = useState(false);

  return (
    <Sheet open={abierto} onOpenChange={setAbierto}>
      <SheetTrigger aria-label="Abrir menú" className="p-1.5">
        <Menu/>
      </SheetTrigger>
      <SheetContent className="gap-3 py-4">
        <SheetTitle className="flex items-center gap-2 px-5 pr-12 font-bold">
          {isAuthenticated ? (
            <>
              <CircleUserRound className="shrink-0 text-primary"/>
              <span className="truncate">{email}</span>
            </>
          ) : 'Te damos la bienvenida'}
        </SheetTitle>
        <Separator/>
        {isAuthenticated ? (
          <MobileNavLinks alNavegar={() => setAbierto(false)}/>
        ) : (
          <Button onClick={login} className="mx-5 font-bold">Iniciar sesión</Button>
        )}
      </SheetContent>
    </Sheet>
  )
}
