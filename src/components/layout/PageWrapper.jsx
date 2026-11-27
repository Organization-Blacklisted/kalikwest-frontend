import Header from "./Navbar";
import Footer from "./Footer";
import ScheduleCta from "@/components/sections/ScheduleCta";
import { useLocation } from "react-router-dom";
import scheduleCtaData from "@/data/scheduleCta.data";
import useSeo from "@/seo/useSeo";
import { PAGES, normalisePath } from "@/seo/siteMeta";



const PageWrapper = ({children}) => {
    const { pathname } = useLocation();
    useSeo(pathname);
    // Real pages are at least one screen tall, so the CTA block + footer below never sit
    // inside the first viewport while content is still loading (avoids a large layout shift).
    // The 404 page is left as it was.
    const isKnownPage = normalisePath(pathname) in PAGES;
    const ctaData = scheduleCtaData[pathname]

    const headerVariant = pathname === "/contact-us" ? "light" : "default";

    return (
        <>
        <Header variant={headerVariant}/>
         <main style={isKnownPage ? { minHeight: "100vh" } : undefined}>{children}</main>
         {ctaData && (
         <section className="section-spacing mb-0">
            <ScheduleCta {...ctaData} />
         </section>
         )}          
        <Footer/>
        </>
    )
}

export default PageWrapper;