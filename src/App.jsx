import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Loader from "./components/Loader.jsx";
import BackToTop from "./components/BackToTop.jsx";
import AppRoutes from "./routes.jsx";

// Scrolls to the top of the page on every route change.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname]);
  return null;
}

/**
 * App shell only: global chrome (Loader, Navbar, Footer, Back-to-top)
 * plus the route outlet. Page content itself lives entirely in src/pages/.
 */
export default function App() {
  return (
    <div className="app-shell">
      <Loader />
      <div className="grain" aria-hidden="true" />
      <ScrollToTop />
      <Navbar />
      <main>
        <AppRoutes />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
