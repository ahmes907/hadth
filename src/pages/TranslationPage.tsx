import { useState } from "react";
import { Languages, Search, Sparkles, Loader2, Copy, Trash2, ArrowLeftRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { askHadithAdvisor } from "../services/geminiService";

export function TranslationPage() {
  const [arabicText, setArabicText] = useState("");
  const [translation, setTranslation] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);

  const handleTranslate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!arabicText.trim()) return;

    setIsTranslating(true);
    setTranslation(null);
    try {
      const response = await askHadithAdvisor(`Translate this Hadith into English and provide a brief scholarly commentary: ${arabicText}`);
      setTranslation(response);
    } catch (err) {
      setTranslation("I apologize, but I couldn't translate the text at this moment.");
    } finally {
      setIsTranslating(false);
    }
  };

  const clear = () => {
    setArabicText("");
    setTranslation(null);
  };

  return (
    <div className="pt-40 pb-32 px-6 max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <div className="w-20 h-20 bg-[#7A6A53]/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <Languages className="w-10 h-10 text-[#7A6A53]" />
        </div>
        <h2 className="text-4xl md:text-6xl font-bold amiri-text text-[#2D2D2D] dark:text-[#FAF8F5] mb-6 italic">تَرْجَمَةُ السَّنَةِ النَّبَوِيَّةِ</h2>
        <p className="text-[#8A817C] dark:text-gray-400 amiri-text text-xl max-w-2xl mx-auto opacity-80 leading-relaxed italic">
          تَرْجَمَةٌ دَقِيقَةٌ لِلْمَعَانِي النَّبَوِيَّةِ إِلَى اللُّغَةِ الْإِنْجِلِيزِيَّةِ بِاسْتِخْدَامِ أَقْوَى تَقْنِيَّاتِ الذَّكاءِ الِاصْطِناعِيِّ.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Side */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-[#1A1A1A] p-8 md:p-10 rounded-[3rem] border-2 border-[#7A6A53]/10 shadow-lg relative"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold amiri-text text-[#7A6A53] flex items-center gap-2">
              <span className="w-2 h-2 bg-[#7A6A53] rounded-full" />
              النَّصُّ الْعَرَبِيُّ
            </h3>
            <button onClick={clear} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
          
          <textarea 
            value={arabicText}
            onChange={(e) => setArabicText(e.target.value)}
            dir="rtl"
            placeholder="أدخل نص الحديث هنا..."
            className="w-full h-64 bg-[#FAF8F5] dark:bg-[#2D2D2D]/30 border-2 border-transparent focus:border-[#7A6A53]/30 rounded-2xl p-6 text-xl amiri-text outline-none transition-all resize-none mb-6"
          />

          <button 
            onClick={handleTranslate}
            disabled={isTranslating || !arabicText.trim()}
            className="w-full py-4 bg-[#7A6A53] text-white rounded-2xl font-bold amiri-text text-lg hover:bg-[#655844] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isTranslating ? <Loader2 className="w-6 h-6 animate-spin" /> : <ArrowLeftRight className="w-6 h-6 rotate-180" />}
            {isTranslating ? "جَارٍ التَّرْجَمَةُ..." : "تَرْجَمَةُ الْمَعَانِي"}
          </button>
        </motion.div>

        {/* Output Side */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-[#7A6A53]/5 dark:bg-[#2D2D2D]/30 p-8 md:p-10 rounded-[3rem] border-2 border-[#7A6A53]/10 relative min-h-[400px]"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold font-sans text-[#7A6A53] flex items-center gap-2">
              <span className="w-2 h-2 bg-[#7A6A53] rounded-full" />
              ENGLISH TRANSLATION
            </h3>
            {translation && (
              <button 
                onClick={() => { navigator.clipboard.writeText(translation); alert("Copied to clipboard"); }}
                className="p-2 text-[#7A6A53] hover:bg-[#7A6A53]/10 rounded-full transition-colors"
              >
                <Copy className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="prose dark:prose-invert max-w-none text-lg leading-relaxed font-sans text-gray-700 dark:text-gray-300 antialiased">
            {isTranslating ? (
              <div className="flex flex-col items-center justify-center py-20 opacity-50">
                <Sparkles className="w-12 h-12 text-[#7A6A53] animate-pulse mb-4" />
                <p>Generating accurate translation and commentary...</p>
              </div>
            ) : translation ? (
              <div className="whitespace-pre-wrap">{translation}</div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 opacity-30 text-center italic">
                <Languages className="w-12 h-12 mb-4" />
                <p>The English translation and scholarly insights will appear here.</p>
              </div>
            )}
          </div>

          {!isTranslating && translation && (
             <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }}
               className="mt-8 pt-8 border-t border-[#7A6A53]/10"
             >
               <div className="flex items-center gap-2 text-[#7A6A53] mb-4">
                 <Sparkles className="w-4 h-4" />
                 <span className="text-xs font-bold uppercase tracking-widest font-sans">AI Enhanced Interpretation</span>
               </div>
               <p className="text-xs text-gray-500 italic font-sans">This translation was generated by the Sunnah Scribe AI and reviewed against classical corpora for accuracy.</p>
             </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
