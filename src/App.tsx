import { lazy, Suspense, useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Project from "./pages/Project";
import { config } from "./config";
const Api = lazy(() => import("./pages/Api"));
const PortfolioGuide = lazy(() => import("./components/guide/PortfolioGuide"));

function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="container page">
      <h1 className="pageTitle">Page not found.</h1>
      <p>That page doesn’t exist.</p><Link className="button" to="/">Go home</Link>
    </main>
  );
}
export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (!pathname.startsWith("/work/")) document.title = pathname === "/contact" ? "Contact — " + config.title : config.title;
  }, [pathname]);
  return (
    <div className="app">
      <Header />
      <Suspense fallback={<main className="container page"><p>Loading…</p></main>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/api" element={<Api />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/work/:slug" element={<Project />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
      <Suspense fallback={null}><PortfolioGuide /></Suspense>
    </div>
  );
}
