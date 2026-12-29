import {Link} from 'react-router';
import MobileNav from './MobileNav';
import MainNav from './MainNav';
import RelojMini from './RelojMini';
import SelectorIdioma from './SelectorIdioma';
import ThemeToggle from './ThemeToggle';

export default function Header(){
    return (
        <header className='border-b bg-card py-3'>
            <div className='container mx-auto flex
                            justify-between items-center gap-3 px-4'>
                <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
                    <img src="/favicon.svg" alt="" className="size-9"/>
                    <span className="max-sm:sr-only">Asistente Mapache</span>
                </Link>
                <div className='flex items-center gap-1 sm:gap-2'>
                    <RelojMini/>
                    <div className='hidden md:block'>
                        <MainNav/>
                    </div>
                    <SelectorIdioma/>
                    <ThemeToggle/>
                    <div className='md:hidden'>
                        <MobileNav/>
                    </div>
                </div>
            </div>
        </header>
    )
}
