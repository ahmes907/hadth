import { useState } from "react";
import { Info, BookOpen, ShieldCheck, Search, Sparkles, Loader2, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { askHadithAdvisor } from "../services/geminiService";

const TERMS = [
  // ... existing terms ...
  { term: "الْحَدِيثُ", definition: "هُوَ كُلُّ مَا أُضِيفَ إِلَى النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ مِنْ قَوْلٍ أَوْ فِعْلٍ أَوْ تَقْرِيرٍ أَوْ صِفَةٍ." },
  { term: "السُّنَّةُ", definition: "فِي اللُّغَةِ هِيَ الطَّرِيقَةُ، وَفِي الِاصْطِلَاحِ هِيَ مَا أَثَرُ عَنِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ مِنْ غَيْرِ الْقُرْآنِ." },
  { term: "السَّنَدُ", definition: "هُوَ سِلْسِلَةُ الرِّجَالِ الْمُوصِلَةُ لِلْمَتْنِ." },
  { term: "الْمَتْنُ", definition: "هُوَ مَا يَنْتَهِي إِلَيْهِ السَّنَدُ مِنَ الْكَلَامِ." },
  { term: "الصَّحِيحُ", definition: "هُوَ مَا اتَّصَلَ سَنَدُهُ بِنَقْلِ الْعَدْلِ الضَّابِطِ عَنْ مِثْلِهِ إِلَى مُنْتَهَاهُ مِنْ غَيْرِ شُذُوذٍ وَلَا عِلَّةٍ." },
  { term: "الْحَسَنُ", definition: "هُوَ مَا اتَّصَلَ سَنَدُهُ بِنَقْلِ الْعَدْلِ الَّذِي خَفَّ ضَبْطُهُ عَنْ مِثْلِهِ إِلَى مُنْتَهَاهُ مِنْ غَيْرِ شُذُوذٍ وَلَا عِلَّةٍ." },
  { term: "الضَّعِيفُ", definition: "هُوَ مَا لَمْ يَجْتَمِعْ فِيهِ صِفَاتُ الصَّحِيحِ وَلَا صِفَاتُ الْحَسَنِ." },
  { term: "الْمُتَوَاتِرُ", definition: "هُوَ مَا رَوَاهُ جَمْعٌ تُحِيلُ الْعَادَةُ تَوَاطُؤَهُمْ عَلَى الْكَذِبِ عَنْ مِثْلِهِمْ مِنْ أَوَّلِ السَّنَدِ إِلَى مُنْتَهَاهُ." },
  { term: "الْآحَادُ", definition: "هُوَ مَا لَمْ يَجْمَعْ شُرُوطَ الْمُتَوَاتِرِ." },
  { term: "الْمُرْسَلُ", definition: "هُوَ مَا سَقَطَ مِنْ آخِرِ سَنَدِهِ مَنْ بَعْدَ التَّابِعِيِّ." },
  { term: "الْمَوْقُوفُ", definition: "هُوَ مَا أُضِيفَ إِلَى الصَّحَابَةِ مِنْ قَوْلٍ أَوْ فِعْلٍ أَوْ تَقْرِيرٍ." }
];

export function TerminologyPage() {
  const [search, setSearch] = useState("");
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const filteredTerms = TERMS.filter(t => 
    t.term.includes(search) || t.definition.includes(search)
  );

  const handleAiInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    setIsLoadingAi(true);
    setAiResponse(null);
    try {
      const response = await askHadithAdvisor(`Explain the Hadith terminology: ${aiQuery}`);
      setAiResponse(response);
    } catch (err) {
      setAiResponse("I apologize, but I couldn't process your inquiry at this moment.");
    } finally {
      setIsLoadingAi(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
        stiffness: 120
      }
    }
  };

  return (
    <div className="pt-40 pb-32 px-6 max-w-6xl mx-auto" dir="rtl">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <div className="w-20 h-20 bg-[#7A6A53]/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShieldCheck className="w-10 h-10 text-[#7A6A53]" />
        </div>
        <h2 className="text-4xl md:text-6xl font-bold amiri-text text-[#2D2D2D] dark:text-[#FAF8F5] mb-6 italic tracking-tight">مُصْطَلَحَاتُ عُلُومِ الْحَدِيثِ</h2>
        <p className="text-[#8A817C] dark:text-gray-400 amiri-text text-xl max-w-2xl mx-auto opacity-80 leading-relaxed italic">دَلِيلٌ شَامِلٌ لِمَفَاهِيمِ وَمُصْطَلَحَاتِ فُنُونِ الْحَدِيثِ النَّبَوِيُّ وَعُلُومِهِ، مُيَسَّرٌ لِطَالِبِ الْعِلْمِ.</p>
      </motion.div>

      {/* Local Search */}
      <div className="mb-16 max-w-2xl mx-auto relative group">
        <div className="absolute inset-0 bg-[#7A6A53]/5 blur-xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity" />
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ابحث عن مصطلح..."
          className="w-full bg-[#FAF8F5] dark:bg-[#1A1A1A] border-2 border-[#7A6A53]/20 rounded-full py-5 pr-14 pl-6 text-xl amiri-text focus:border-[#7A6A53] outline-none transition-all shadow-sm relative z-10"
        />
        <Search className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-[#7A6A53]/60 group-focus-within:text-[#7A6A53] transition-colors z-20" />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24"
      >
        {filteredTerms.map((item, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02 }}
            className="p-10 bg-[#FAF8F5] dark:bg-[#1A1A1A] border-2 border-[#7A6A53]/5 dark:border-[#2D2D2D] rounded-[3rem] hover:border-[#7A6A53]/30 transition-all group shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#7A6A53]/5 rounded-bl-[4rem] -mr-8 -mt-8 transition-transform group-hover:scale-110" />
            
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="p-3 bg-[#7A6A53]/10 text-[#7A6A53] rounded-xl group-hover:bg-[#7A6A53] group-hover:text-white transition-all">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold amiri-text text-[#2D2D2D] dark:text-[#FAF8F5] tracking-tight">{item.term}</h3>
            </div>
            <p className="text-[#5A514C] dark:text-gray-300 amiri-text text-lg leading-relaxed relative z-10 antialiased font-medium">
              {item.definition}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* AI Inquiry Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-[#7A6A53]/5 dark:bg-[#2D2D2D]/30 border-2 border-[#7A6A53]/10 rounded-[4rem] p-12 md:p-16 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#7A6A53]/5 rounded-bl-full -mr-32 -mt-32" />
        
        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-[#7A6A53]" />
            <h3 className="text-3xl font-bold amiri-text text-[#2D2D2D] dark:text-[#FAF8F5]">اسأل الْمُسْتَشَارَ الذَّكِيَّ</h3>
          </div>
          <p className="amiri-text text-xl text-[#8A817C] dark:text-gray-400 mb-10 italic">هَلْ لَدَيْكَ سُؤَالٌ حَوْلَ مُصْطَلَحَاتِ الْحَدِيثِ؟ اسْأَلْ مَوْسُوعَتَنَا الذَّكِيَّةَ لِلْحُصُولِ عَلَى تَفْسِيرٍ مُفَصَّلٍ.</p>
          
          <form onSubmit={handleAiInquiry} className="flex flex-col sm:flex-row gap-4 mb-10">
            <input 
              type="text"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              placeholder="مثال: ما الفرق بين الحديث القدسي والحديث النبوي؟"
              className="flex-grow bg-white dark:bg-[#1A1A1A] border-2 border-[#7A6A53]/10 rounded-2xl px-8 py-4 text-lg amiri-text focus:border-[#7A6A53] outline-none shadow-sm"
            />
            <button 
              disabled={isLoadingAi}
              className="px-10 py-4 bg-[#7A6A53] text-white rounded-2xl font-bold amiri-text text-lg hover:bg-[#655844] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoadingAi && <Loader2 className="w-5 h-5 animate-spin" />}
              {isLoadingAi ? "جَارٍ الِاسْتِفْسَارُ..." : "اسْأَلِ الآن"}
            </button>
          </form>

          <AnimatePresence>
            {aiResponse && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-white dark:bg-[#1A1A1A] p-10 rounded-[3rem] border-2 border-[#7A6A53]/10 text-right shadow-xl relative"
              >
                <button 
                  onClick={() => setAiResponse(null)}
                  className="absolute top-6 left-6 p-2 bg-[#7A6A53]/10 text-[#7A6A53] rounded-full hover:bg-red-500 hover:text-white transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="prose dark:prose-invert max-w-none amiri-text text-lg leading-loose text-[#2D2D2D] dark:text-gray-200">
                  {aiResponse}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
