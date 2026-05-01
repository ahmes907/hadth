import { useState, useMemo } from "react";
import { Search, ChevronLeft, Loader2, BookOpen, X, Download, Copy, Book, User, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { HADITH_DATA } from "@/src/data";
import { type Hadith } from "@/src/types";
import { fetchFullBook, KUTUB_AL_SITTAH, type BookMetadata, type Chapter } from "@/src/services/hadithService";
import { getNarratorInfo, normalizeArabic } from "@/src/services/narratorService";
import { explainHadith } from "@/src/services/geminiService";
import { useNavigate } from "react-router-dom";

export function HadithExplorer() {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [bookHadiths, setBookHadiths] = useState<Hadith[] | null>(null);
  const [bookChapters, setBookChapters] = useState<Chapter[] | null>(null);
  const [displayResults, setDisplayResults] = useState<Hadith[] | null>(null);
  const [viewMode, setViewMode] = useState<'books' | 'chapters' | 'hadiths'>('books');
  const [selectedHadith, setSelectedHadith] = useState<Hadith | null>(null);
  const [activeBook, setActiveBook] = useState<BookMetadata | null>(null);
  const [activeChapter, setActiveChapter] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 12;

  const navigate = useNavigate();

  const handleExplain = (h: Hadith) => {
    navigate(`/interpretation?q=${encodeURIComponent(h.text.substring(0, 50))}`);
  };

  const loadBook = async (book: BookMetadata) => {
    setIsSearching(true);
    setActiveBook(book);
    try {
      const { hadiths, chapters } = await fetchFullBook(book.id);
      
      setBookChapters(chapters);

      const mappedData: Hadith[] = hadiths.map((h: any) => {
        const narratorInfo = getNarratorInfo(h.english.narrator || "");
        const chapterName = chapters.find(c => c.id === h.chapterId)?.arabic || `بَاب رقم ${h.chapterId}`;
        
        return {
          id: `${book.id}-${h.id}`,
          text: h.arabic,
          translation: "",
          source: book.arabicName,
          chapter: chapterName,
          chapterId: h.chapterId,
          grade: "صحيح",
          gradeBy: book.arabicName,
          explanation: h.english.narrator || "الراوي غير محدد",
          narratorNameAr: narratorInfo?.nameAr || "صحابي من رواة الأثر",
          narratorBioAr: narratorInfo?.bioAr || "صحابي جليل من خيرة أصحاب النبي صلى الله عليه وسلم، كرس حياته لحماية ونقل السنة النبوية المطهرة للأمة.",
          tags: [book.arabicName]
        } as any;
      });
      setBookHadiths(mappedData);
      setDisplayResults(null); 
      setViewMode('chapters');
      setPage(1);
    } catch (err) {
      console.error(err);
      alert("خطأ في جلب البيانات.");
    } finally {
      setIsSearching(false);
    }
  };

  const chapters = useMemo(() => {
    if (!bookHadiths) return [];
    
    // Create a map of chapter IDs to names
    const uniqueChapters = new Map<number, string>();
    bookHadiths.forEach(h => {
      const chId = (h as any).chapterId;
      if (!uniqueChapters.has(chId)) {
        uniqueChapters.set(chId, h.chapter);
      }
    });

    return Array.from(uniqueChapters.entries()).sort((a, b) => a[0] - b[0]);
  }, [bookHadiths]);

  const selectChapter = (chName: string) => {
    if (!bookHadiths) return;
    setActiveChapter(chName);
    const filtered = bookHadiths.filter(h => h.chapter === chName);
    setDisplayResults(filtered);
    setViewMode('hadiths');
    setPage(1);
  };

  const paginatedResults = useMemo(() => {
    if (!displayResults) return [];
    return displayResults.slice(0, page * ITEMS_PER_PAGE);
  }, [displayResults, page]);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) {
       if (viewMode === 'hadiths' && activeChapter) {
          const filtered = bookHadiths!.filter(h => h.chapter === activeChapter);
          setDisplayResults(filtered);
       } else {
          setDisplayResults(null);
          setViewMode('books');
       }
       return;
    }

    setIsSearching(true);
    setTimeout(() => {
      // Robust source selection: prioritize book, fallback to full data if query exists
      const source = (bookHadiths && bookHadiths.length > 0) ? bookHadiths : HADITH_DATA;
      const normalizedQuery = normalizeArabic(query);
      
      const filtered = source.filter(h => {
        const normalizedText = normalizeArabic(h.text || "");
        const normalizedNarrator = normalizeArabic((h as any).narratorNameAr || "");
        const normalizedSource = normalizeArabic(h.source || "");
        
        return normalizedText.includes(normalizedQuery) || 
               normalizedNarrator.includes(normalizedQuery) ||
               normalizedSource.includes(normalizedQuery);
      });
      
      setDisplayResults(filtered);
      setViewMode('hadiths');
      setIsSearching(false);
      setPage(1);
    }, 400);
  };

  const resetView = () => {
    setBookHadiths(null);
    setBookChapters(null);
    setDisplayResults(null);
    setActiveBook(null);
    setActiveChapter(null);
    setViewMode('books');
    setQuery("");
  };

  const backToChapters = () => {
    setDisplayResults(null);
    setActiveChapter(null);
    setViewMode('chapters');
  };

  const copyToClipboard = (h: Hadith) => {
    const text = `« ${h.text} »\nالمصدر: ${h.source}\nالراوي: ${(h as any).narratorNameAr}`;
    navigator.clipboard.writeText(text);
    alert("تم نسخ الحديث النبوي الشريف");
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
    <div className="max-w-6xl mx-auto px-6 py-16" dir="rtl">
       <motion.div 
         initial={{ opacity: 0, y: 30 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, ease: "easeOut" }}
         className="text-center mb-16 px-4"
       >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.2 }}
            className="w-16 h-16 bg-[#7A6A53]/10 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <BookOpen className="w-8 h-8 text-[#7A6A53]" />
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold amiri-text text-[#2D2D2D] dark:text-[#FAF8F5] mb-4 italic tracking-tight">الْبَحْثُ الْمَوْسُوعِيُّ</h2>
          <p className="text-[#8A817C] amiri-text text-lg italic opacity-70">« جَمِيعُ الْأَحَادِيثِ مِنْ مَصَادِرِهَا الْأَصْلِيَّةِ بِتَنْسِيقٍ بَدِيعٍ »</p>
       </motion.div>

       <motion.form 
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.4, duration: 0.6 }}
         onSubmit={handleSearch} 
         className="mb-16"
        >
          <div className="relative group max-w-2xl mx-auto">
            <div className="absolute inset-0 bg-[#7A6A53]/5 blur-xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity" />
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث في المتن أو اسم الراوي..."
              className="w-full bg-[#FAF8F5] dark:bg-[#1A1A1A] border-2 border-[#7A6A53]/20 rounded-full py-5 pr-14 pl-32 text-lg amiri-text focus:border-[#7A6A53] outline-none transition-all shadow-sm relative z-10"
            />
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-[#7A6A53]/60 group-focus-within:text-[#7A6A53] transition-colors z-20" />
            <button 
              type="submit"
              className="absolute left-3 top-1/2 -translate-y-1/2 px-8 py-3 bg-[#7A6A53] text-[#FAF8F5] rounded-full font-bold amiri-text text-sm hover:bg-[#655844] transition-all z-20 shadow-lg shadow-[#7A6A53]/20"
            >
              بَحْث
            </button>
          </div>
       </motion.form>

       <AnimatePresence mode="wait">
          {isSearching ? (
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center py-24"
            >
               <Loader2 className="w-12 h-12 text-[#7A6A53] animate-spin mb-6" />
               <p className="text-[#7A6A53] amiri-text italic text-xl">جَارِي اسْتِحْضَارُ الْبَيَانَاتِ...</p>
            </motion.div>
          ) : viewMode === 'books' ? (
            <motion.div 
              key="books" 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {KUTUB_AL_SITTAH.map((book) => (
                <motion.div 
                  key={book.id} 
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => loadBook(book)} 
                  className="bg-[#FAF8F5] dark:bg-[#2D2D2D]/30 border-2 border-[#7A6A53]/10 p-8 rounded-[2.5rem] group hover:border-[#7A6A53] transition-all cursor-pointer shadow-sm relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-[#7A6A53]/10 group-hover:bg-[#7A6A53] transition-colors" />
                  <Book className="w-8 h-8 mb-6 text-[#7A6A53]/40 group-hover:text-[#7A6A53] transition-colors" />
                  <h3 className="text-2xl font-bold amiri-text italic text-[#2D2D2D] dark:text-[#FAF8F5]">{book.arabicName}</h3>
                  <p className="text-xs text-[#7A6A53] font-bold uppercase mt-3 tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">{book.count} حَدِيثٍ نَبَوِيٍّ</p>
                </motion.div>
              ))}
            </motion.div>
          ) : viewMode === 'chapters' ? (
            <motion.div 
              key="chapters" 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
               <motion.div variants={itemVariants} className="flex items-center justify-between border-b-2 border-[#7A6A53]/10 pb-6">
                  <div>
                    <span className="text-[10px] font-bold text-[#7A6A53] uppercase tracking-widest block mb-1">الْكِتَابُ الْحَالِيُّ</span>
                    <h3 className="text-3xl font-bold amiri-text italic text-[#2D2D2D] dark:text-[#FAF8F5]">{activeBook?.arabicName}</h3>
                  </div>
                  <button onClick={resetView} className="px-6 py-2 border-2 border-[#7A6A53]/20 text-[#7A6A53] rounded-full font-bold amiri-text text-sm hover:bg-[#7A6A53] hover:text-white transition-all">الْعَوْدَةُ لِلْمَكْتَبَةِ</button>
               </motion.div>
               <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {chapters.map(([id, name]) => (
                    <motion.button 
                      key={id} 
                      variants={itemVariants}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => selectChapter(name)} 
                      className="p-5 bg-[#FAF8F5] dark:bg-[#2D2D2D]/20 border-2 border-[#7A6A53]/5 rounded-2xl text-center amiri-text hover:border-[#7A6A53] hover:bg-[#7A6A53] hover:text-white transition-all shadow-sm group"
                    >
                       <span className="text-xs font-bold opacity-60 group-hover:opacity-100 uppercase block mb-1">بَابُ</span>
                       <span className="text-lg font-bold line-clamp-2">{name}</span>
                    </motion.button>
                  ))}
               </motion.div>
            </motion.div>
          ) : (
            <motion.div 
              key="hadiths" 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-10"
            >
               <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-2 border-[#7A6A53]/10 pb-8">
                  <div>
                    <h3 className="text-2xl font-bold amiri-text italic text-[#2D2D2D] dark:text-[#FAF8F5]">{activeBook?.arabicName} <span className="mx-2 text-[#7A6A53]/30">/</span> {activeChapter}</h3>
                    <p className="text-sm text-[#7A6A53] font-bold mt-1 opacity-60">تَمَّ الْعُثُورُ عَلَى {displayResults?.length} أَحَادِيثَ</p>
                  </div>
                  <div className="flex gap-3">
                     <button onClick={backToChapters} className="px-6 py-2.5 bg-[#7A6A53]/10 text-[#7A6A53] rounded-full font-bold amiri-text text-sm hover:bg-[#7A6A53] hover:text-white transition-all">قائمة الأبواب</button>
                     <button onClick={resetView} className="px-6 py-2.5 bg-gray-100 dark:bg-[#7A6A53]/20 text-gray-600 dark:text-[#A3937B] rounded-full font-bold amiri-text text-sm hover:bg-gray-200 dark:hover:bg-[#7A6A53]/30 transition-all">إغلاق</button>
                  </div>
               </motion.div>

               <motion.div variants={containerVariants} className="space-y-6">
                 {paginatedResults.map((h, i) => (
                   <motion.div 
                      key={h.id} 
                      variants={itemVariants}
                      className="bg-[#FAF8F5] dark:bg-[#1A1A1A] border-2 border-[#7A6A53]/5 p-8 rounded-[3rem] hover:border-[#7A6A53]/30 transition-all shadow-sm group relative"
                   >
                      <div className="flex items-center justify-between mb-8 relative z-10">
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-[#7A6A53]/10 flex items-center justify-center text-sm font-bold text-[#7A6A53]">
                               #{i + 1}
                            </div>
                            <span className="text-sm font-bold text-[#7A6A53] opacity-60 uppercase tracking-widest">{h.source}</span>
                         </div>
                         <button 
                            onClick={() => copyToClipboard(h)}
                            className="p-3 bg-[#7A6A53]/5 rounded-xl text-[#7A6A53] hover:bg-[#7A6A53] hover:text-[#FAF8F5] transition-all"
                          >
                           <Copy className="w-4 h-4" />
                         </button>
                      </div>
                      
                      <p className="text-xl md:text-2xl amiri-text leading-[1.8] text-center mb-10 italic font-semibold text-[#2D2D2D] dark:text-[#FAF8F5] relative z-10 antialiased px-4">
                        « {h.text} »
                      </p>

                      <div className="flex items-center justify-between pt-6 border-t border-[#7A6A53]/10">
                         <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[#7A6A53]/5 rounded-full flex items-center justify-center">
                              <User className="w-4 h-4 text-[#7A6A53]" />
                            </div>
                            <div className="text-right">
                              <p className="text-[9px] font-bold text-[#7A6A53] uppercase tracking-tighter mb-0.5">راوي الحديث</p>
                              <p className="text-sm font-bold amiri-text italic text-[#2D2D2D] dark:text-[#FAF8F5]">{(h as any).narratorNameAr}</p>
                            </div>
                         </div>
                         <button 
                            onClick={() => setSelectedHadith(h)} 
                            className="flex items-center gap-2 px-6 py-2 bg-[#7A6A53] text-[#FAF8F5] rounded-xl font-bold amiri-text text-xs hover:bg-[#655844] transition-all shadow-md shadow-[#7A6A53]/10"
                          >
                            <span>التفاصيل</span> 
                            <ChevronLeft className="w-3 h-3" />
                         </button>
                      </div>
                   </motion.div>
                 ))}
                 
                 {displayResults!.length > paginatedResults.length && (
                   <div className="flex justify-center pt-10">
                      <button 
                        onClick={() => setPage(p => p + 1)} 
                        className="px-12 py-4 bg-[#7A6A53]/5 border-2 border-[#7A6A53]/10 text-[#7A6A53] rounded-2xl font-bold amiri-text hover:bg-[#7A6A53] hover:text-white transition-all text-sm shadow-sm"
                      >
                        عَرْضُ مَزِيدٍ مِنَ الْأَحَادِيثِ الشَّرِيفَةِ...
                      </button>
                   </div>
                 )}
               </motion.div>
            </motion.div>
          )}
       </AnimatePresence>

       {/* Detail Modal */}
       <AnimatePresence>
          {selectedHadith && (
            <>
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                onClick={() => setSelectedHadith(null)} 
                className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100]" 
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }} 
                animate={{ opacity: 1, scale: 1, y: 0 }} 
                exit={{ opacity: 0, scale: 0.95, y: 20 }} 
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF8F5] dark:bg-[#111111] z-[101] rounded-[3.5rem] p-8 md:p-12 shadow-2xl border-2 border-[#7A6A53]/20"
              >
                  <button 
                    onClick={() => setSelectedHadith(null)} 
                    className="absolute top-6 right-6 p-3 bg-[#7A6A53]/5 rounded-2xl text-[#7A6A53] hover:bg-[#7A6A53] hover:text-white transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="text-center mb-10">
                    <span className="text-[10px] font-bold text-[#7A6A53] uppercase tracking-[0.4em] mb-3 block">تَفَاصِيلُ الْحَدِيثِ</span>
                    <h3 className="text-2xl md:text-3xl font-bold amiri-text italic text-[#2D2D2D] dark:text-[#FAF8F5]">{selectedHadith.source}</h3>
                    <div className="h-1 w-20 bg-[#7A6A53]/20 mx-auto mt-4 rounded-full" />
                  </div>

                  <div className="bg-white dark:bg-[#1A1A1A] p-10 rounded-[3rem] border-2 border-[#7A6A53]/10 mb-10 italic text-center relative overflow-hidden group shadow-sm">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#7A6A53]/5 rounded-bl-[5rem] -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                    <p className="text-xl md:text-2xl amiri-text leading-[1.8] font-semibold text-[#2D2D2D] dark:text-[#FAF8F5] relative z-10 selection:bg-[#7A6A53] selection:text-white">
                      « {selectedHadith.text} »
                    </p>
                  </div>

                  <div className="space-y-8">
                     <div className="bg-[#7A6A53]/5 p-8 rounded-[2.5rem] border border-[#7A6A53]/10">
                        <div className="flex items-center gap-3 mb-4">
                           <User className="w-5 h-5 text-[#7A6A53]" />
                           <p className="text-xl font-bold text-[#7A6A53] amiri-text">عَنِ الرَّاوِي: {(selectedHadith as any).narratorNameAr}</p>
                        </div>
                        <p className="text-[#5A514C] dark:text-gray-400 amiri-text text-lg leading-relaxed italic">{(selectedHadith as any).narratorBioAr}</p>
                     </div>

                     <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <button 
                          onClick={() => copyToClipboard(selectedHadith)} 
                          className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-4 bg-[#7A6A53] text-[#FAF8F5] rounded-2xl font-bold amiri-text text-lg hover:bg-[#655844] transition-all shadow-lg shadow-[#7A6A53]/20"
                        >
                          <Copy className="w-5 h-5" /> 
                          <span>نَسْخُ الْحَدِيثِ</span>
                        </button>
                        <div className="px-6 py-3 bg-[#7A6A53]/5 border-2 border-[#7A6A53]/10 rounded-2xl">
                           <span className="text-sm font-bold text-[#7A6A53] font-sans">CHAPTER: {selectedHadith.chapter}</span>
                        </div>
                     </div>
                  </div>
              </motion.div>
            </>
          )}
       </AnimatePresence>
    </div>
  );
}
