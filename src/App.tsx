import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { EncyclopediaPage } from "./pages/EncyclopediaPage";
import { InterpretationPage } from "./pages/InterpretationPage";
import { TerminologyPage } from "./pages/TerminologyPage";
import { TranslationPage } from "./pages/TranslationPage";
import { DesignPage } from "./pages/DesignPage";
import { ScrollToTop } from "./components/ScrollToTop";
import { type Theme } from "./types";

export default function App() {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#1A1A1A] transition-colors duration-500 selection:bg-[#7A6A53]/20 selection:text-[#7A6A53]">
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/encyclopedia" element={<EncyclopediaPage />} />
            <Route path="/interpretation" element={<InterpretationPage />} />
            <Route path="/translation" element={<TranslationPage />} />
            <Route path="/terminology" element={<TerminologyPage />} />
            <Route path="/design" element={<DesignPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
