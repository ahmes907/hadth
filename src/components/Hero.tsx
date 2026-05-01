import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Search } from "lucide-react";

export function Hero() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/interpretation?q=${encodeURIComponent(query)}`);
  };

  const containerVariants = {
// ... existing code ...
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 25,
        stiffness: 100
      }
    }
  };

  return (
    <section className="relative pt-40 pb-20 px-6 overflow-hidden min-h-[60vh] flex flex-col items-center justify-center text-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5 dark:opacity-[0.03] pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabic-pattern.png')] scale-150 rotate-12" />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 max-w-4xl"
      >
        <motion.span 
          variants={itemVariants}
          className="inline-block text-[#7A6A53] dark:text-[#A3937B] font-bold mb-4 tracking-widest uppercase text-xs arabic-text"
        >
          ا نُرحب بكم في
        </motion.span>
        
        <motion.h1 
          variants={itemVariants}
          className="text-6xl md:text-8xl lg:text-9xl font-bold amiri-text mb-8 text-[#2D2D2D] dark:text-white leading-tight drop-shadow-sm italic"
        >
          موسوعة السنة النبوية
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-[#8A817C] dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-6 arabic-text font-medium opacity-80"
        >
          المكتبة الرقمية الشاملة لخدمة السنة النبوية المطهرة والبحث في أمهات الكتب والمتون المعتمدة بالرسم العثماني الدقيق.
        </motion.p>

        <motion.form 
          variants={itemVariants}
          onSubmit={handleSearch}
          className="relative group max-w-2xl mx-auto mb-10"
        >
          <div className="absolute inset-0 bg-[#7A6A53]/5 blur-2xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity" />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في الموسوعة الشاملة (الحديث، الراوي، الشرح)..."
            className="w-full bg-white dark:bg-[#1A1A1A] border-2 border-[#7A6A53]/20 rounded-3xl py-6 pr-14 pl-6 text-xl amiri-text focus:border-[#7A6A53] outline-none transition-all shadow-xl relative z-10 text-right"
          />
          <Search className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-[#7A6A53]/60 group-focus-within:text-[#7A6A53] transition-colors z-20" />
          <button type="submit" className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#7A6A53] text-white px-8 py-3 rounded-2xl font-bold amiri-text text-sm z-20 hover:bg-[#655844] transition-all">بَحْث</button>
        </motion.form>

        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button 
            onClick={() => navigate('/encyclopedia')}
            className="px-10 py-4 bg-[#7A6A53] hover:bg-[#655844] text-white rounded-full font-bold transition-all transform hover:scale-105 arabic-text shadow-xl shadow-[#7A6A53]/20"
          >
            تصفح الموسوعة
          </button>
          <button 
            onClick={() => navigate('/encyclopedia')}
            className="px-10 py-4 bg-white dark:bg-[#1A1A1A] border border-[#E5E0D5] dark:border-[#3D3D3D] hover:border-[#7A6A53] rounded-full font-bold transition-all transform hover:scale-105 arabic-text"
          >
             البحث المتقدم في المتون
          </button>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-gradient-to-b from-[#7A6A53] to-transparent" />
          <span className="text-[9px] text-[#7A6A53] opacity-50 uppercase tracking-[0.3em] font-sans font-bold">SCROLL</span>
        </div>
      </motion.div>
    </section>
  );
}
