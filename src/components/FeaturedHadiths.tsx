import { motion } from "motion/react";
import { HADITH_DATA } from "../data";
import { Quote, Sparkles, ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function FeaturedHadiths() {
  const navigate = useNavigate();
  // Get a few sample hadiths
  const featured = HADITH_DATA.slice(0, 3);

  return (
    <section className="py-24 px-6 bg-[#FAF8F5] dark:bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#7A6A53]/20 to-transparent" />
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4 text-[#7A6A53]">
            <Sparkles className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] font-sans">Featured Gems</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold amiri-text text-[#2D2D2D] dark:text-white mb-6 italic">مِنْ دُرَرِ الْحَدِيثِ النَّبَوِيِّ</h2>
          <div className="w-24 h-1 bg-[#7A6A53] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((h, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group bg-white dark:bg-[#1A1A1A] p-10 rounded-[3rem] border border-[#E5E0D5] dark:border-[#2D2D2D] hover:border-[#7A6A53] transition-all shadow-sm hover:shadow-2xl hover:shadow-[#7A6A53]/5 flex flex-col h-full"
            >
              <Quote className="w-10 h-10 text-[#7A6A53]/20 mb-8 group-hover:text-[#7A6A53] transition-colors" />
              
              <p className="text-xl md:text-2xl amiri-text leading-[1.8] text-[#2D2D2D] dark:text-white mb-8 italic flex-grow">
                « {h.text} »
              </p>

              <div className="pt-6 border-t border-[#E5E0D5] dark:border-[#2D2D2D]">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#7A6A53] amiri-text italic">{h.source}</span>
                  <div className="px-3 py-1 bg-[#7A6A53]/10 rounded-full text-[10px] font-bold text-[#7A6A53] uppercase tracking-wider">
                    {h.grade}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <button 
                onClick={() => navigate('/encyclopedia')}
                className="group flex items-center justify-center gap-3 mx-auto text-lg font-bold text-[#7A6A53] hover:text-[#655844] transition-colors amiri-text italic"
            >
                <span>الِانْتِقَالُ إِلَى الْمَوْسُوعَةِ الشَّامِلَةِ</span>
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" />
            </button>
        </div>
      </div>
    </section>
  );
}
