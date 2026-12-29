import AvisoDemo from "@/components/AvisoDemo";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

type Props = {
    children: React.ReactNode
}

function Layout({children}:Props) {
  return (
    <div className="flex flex-col min-h-screen">
        <AvisoDemo />
        <Header />
        <main className="container mx-auto flex-1 px-4 py-8">
            {children}
        </main>
        <Footer/>
    </div>
  )
}

export default Layout
