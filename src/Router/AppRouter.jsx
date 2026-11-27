import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "@/pages/Home/Home";
import ScrolltoTop from "@/components/layout/ScrollToTop";
import { PAGES, normalisePath } from "@/seo/siteMeta";

// Home is the landing page and stays in the main bundle.
// Every other page is loaded on demand.
const About = lazy(() => import("@/pages/About/About"));
const ServiceMain = lazy(() => import("@/pages/Services/ServiceMain"));
const Contact = lazy(() => import("@/pages/Contact/Contact"));
const Portfolio = lazy(() => import("@/pages/Portfolio/PortfolioList"));
const NotFound = lazy(() => import("@/pages/404/NotFound"));
const PrivacyPolicy = lazy(() => import("@/pages/Legal/Privacy"));
const TermsConditions = lazy(() => import("@/pages/Legal/Terms"));
// Landing page under client review: not linked from the header/footer yet
const CreativeWork = lazy(() => import("@/pages/CreativeWork/CreativeWork"));

// Reserves space while a page chunk loads. For real pages it is one full screen tall, so the
// CTA block and footer (rendered by PageWrapper) start below the fold and nothing visibly
// jumps when the page mounts (this fixed a ~0.9 layout shift). Unknown URLs (404) use less.
const RouteFallback = () => {
    const { pathname } = useLocation();
    const minHeight = normalisePath(pathname) in PAGES ? "100vh" : "70vh";
    return <div style={{ minHeight }} aria-busy="true" />;
};

const AppRouter = () => {
    return (
        <>
        <ScrolltoTop />
        <Suspense fallback={<RouteFallback />}>
        <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/services" element={<ServiceMain/> }/>
        <Route path="/portfolio" element={ <Portfolio/> } />
        <Route path="/contact-us" element={<Contact/>}/>
        <Route path="/privacy-policy" element={ <PrivacyPolicy/>}/>
        <Route path="/terms-conditions" element={ <TermsConditions/> }/>
        <Route path="/creative-work" element={<CreativeWork/>}/>
        <Route path="*" element={<NotFound/> }/>
    </Routes>
    </Suspense>
    </>
    )
}

export default AppRouter;
