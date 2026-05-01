import { motion } from "motion/react";
import { Search, Moon, Sun, Menu, User, BookOpen, Book, Type, Home, Info, ShieldCheck, Languages } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

interface HeaderProps {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export function Header({ theme, toggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "الرَّئِيسِيَّةُ", path: "/", icon: <Home className="w-4 h-4" /> },
    { name: "الْمَوْسُوعَةُ", path: "/encyclopedia", icon: <Book className="w-4 h-4" /> },
    { name: "التَّفْسِيرُ", path: "/interpretation", icon: <Info className="w-4 h-4" /> },
    { name: "التَّرْجَمَةُ", path: "/translation", icon: <Languages className="w-4 h-4" /> },
    { name: "الْمُصْطَلَحَاتُ", path: "/terminology", icon: <Type className="w-4 h-4" /> },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between",
        scrolled ? "bg-[#FAF8F5]/90 dark:bg-[#1A1A1A]/90 backdrop-blur-md border-b border-[#E5E0D5] dark:border-[#2D2D2D]" : "bg-transparent"
      )}
      dir="rtl"
    >
      <div className="flex items-center gap-6">
        <button className="md:hidden p-2 hover:bg-[#E5E0D5]/50 dark:hover:bg-[#2D2D2D] rounded-lg transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        <div className="hidden md:flex items-center gap-1 bg-[#F1EFE9] dark:bg-[#2D2D2D] p-1 rounded-full border border-[#E5E0D5] dark:border-[#3D3D3D]">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold arabic-text transition-all",
                location.pathname === link.path 
                  ? "bg-[#7A6A53] text-white shadow-lg shadow-[#7A6A53]/20" 
                  : "text-[#8A817C] hover:text-[#7A6A53] hover:bg-white dark:hover:bg-[#1A1A1A]"
              )}
            >
              {link.icon}
              <span>{link.name}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4 flex-1 justify-center max-w-sm lg:max-w-md mx-4">
        <div className="relative w-full group">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#7A6A53] transition-colors" />
          <input 
            type="text" 
            placeholder="بحث سريع..." 
            className="w-full bg-white dark:bg-[#2D2D2D]/50 border border-[#E5E0D5] dark:border-[#2D2D2D] rounded-xl py-2 padding-right-10 pr-10 pl-4 focus:ring-1 focus:ring-[#7A6A53] transition-all text-sm arabic-text text-right shadow-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="p-2 hover:bg-[#E5E0D5]/50 dark:hover:bg-[#2D2D2D] rounded-lg transition-colors"
        >
          {theme === "light" ? <Moon className="w-5 h-5 text-[#7A6A53]" /> : <Sun className="w-5 h-5 text-yellow-500" />}
        </button>
        <div className="hidden lg:flex flex-col items-end">
          <span className="text-sm font-bold amiri-text text-[#7A6A53] dark:text-[#A3937B]">موسوعة السنة</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#7A6A53]/10 dark:bg-[#A3937B]/10 flex items-center justify-center border border-[#7A6A53]/20">
           <BookOpen className="w-5 h-5 text-[#7A6A53] dark:text-[#A3937B]" />
        </div>
      </div>
    </header>
  );
}
