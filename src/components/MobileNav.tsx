import { CircleUserRound, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { useAuth0 } from "@auth0/auth0-react";
import MobileNavLinks from "./MobileNavLinks";

export default function MobileNav() {
  const { isAuthenticated, loginWithRedirect, user}=useAuth0();
  return (
    <Sheet>
      <SheetTrigger>
        <Menu className="text-blue-500"/>
      </SheetTrigger>
      <SheetContent className="space-y-3 bg-slate-50 py-4 mx-4 border-blue-500">
        <SheetTitle>
          {
            isAuthenticated ? (
              <span className="flex items-center font-bold gap-2 mx-4">
                <CircleUserRound className="text-blue-500"/>
                {user?.email}
              </span>
            ):(
              <span className="flex items-center font-bold gap-2 mx-4">
                Bienvenid(a) Mapache</span>
            )
          }
          
        </SheetTitle>
        <Separator/>
        <SheetDescription className='flex flex-col gap-4'>
          {
            isAuthenticated?(
              <MobileNavLinks/>
            ):(
              <Button
                onClick={()=>loginWithRedirect()}
                className="flex-1 font-bold bg-blue-500"
            >LogIn</Button>
            )
          }
     
        </SheetDescription>
      </SheetContent>
    </Sheet>
  )
}
