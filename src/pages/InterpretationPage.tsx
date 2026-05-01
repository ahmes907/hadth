import { useState, useMemo, useEffect } from "react";
import { HADITH_DATA } from "../data";
import { BookOpen, Info, ShieldCheck, Search, Loader2, Copy, Book as BookIcon, ChevronRight, User, Sparkles, Languages as LanguagesIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { normalizeArabic, getNarratorInfo } from "../services/narratorService";
import { KUTUB_AL_SITTAH, fetchFullBook, type Hadith, type BookMetadata } from "../services/hadithService";
import { searchHadithWithSharh, getHadithSharh, type DorarHadith } from "../services/hadithSearchService";
import { explainHadith } from "../services/geminiService";
import { cn } from "../lib/utils";

type Mode = 'search' | 'browse' | 'chapters' | 'hadiths' | 'detail';

export function InterpretationPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || "");
  const [mode, setMode] = useState<Mode>('search');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<DorarHadith[]>([]);
  
  // Browse State
  const [activeBook, setActiveBook] = useState<BookMetadata | null>(null);
  const [chapters, setChapters] = useState<[number, string][]>([]);
  const [activeChapter, setActiveChapter] = useState<string | null>(null);
  const [bookHadiths, setBookHadiths] = useState<Hadith[]>([]);
  const [selectedHadith, setSelectedHadith] = useState<Hadith | DorarHadith | null>(null);
  const [liveSharh, setLiveSharh] = useState<string | null>(null);

  // AI State
  const [isExplaining, setIsExplaining] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setQuery(q);
      handleGlobalSearch();
    }
  }, [searchParams]);

  const handleGlobalSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setMode('search');
    try {
      const results = await searchHadithWithSharh(query);
      setSearchResults(results);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleAiExplain = async () => {
    if (!selectedHadith) return;
    setIsExplaining(true);
    setAiExplanation(null);
    try {
      const text = 'hadith' in selectedHadith ? selectedHadith.hadith : selectedHadith.arabic;
      const explanation = await explainHadith(text);
      setAiExplanation(explanation);
    } catch (err) {
      setAiExplanation("Unable to generate AI explanation at this time.");
    } finally {
      setIsExplaining(false);
    }
  };

  const loadBook = async (book: BookMetadata) => {
    setIsSearching(true);
    setActiveBook(book);
    try {
      const { hadiths, chapters: loadedChapters } = await fetchFullBook(book.id);
      setBookHadiths(hadiths);
      
      const chapterMap = new Map<number, string>();
      if (loadedChapters.length > 0) {
        loadedChapters.forEach(c => chapterMap.set(c.id, c.arabic));
      } else {
        hadiths.forEach(h => {
          if (h.chapterId && !chapterMap.has(h.chapterId)) {
            chapterMap.set(h.chapterId, `الباب رقم ${h.chapterId}`);
          }
        });
      }
      setChapters(Array.from(chapterMap.entries()));
      setMode('chapters');
    } catch (err) {
      alert("حدث خطأ أثناء تحميل الكتاب");
    } finally {
      setIsSearching(false);
    }
  };

  const selectChapter = (chapterName: string) => {
    setActiveChapter(chapterName);
    setMode('hadiths');
  };

  const showDetail = async (h: Hadith | DorarHadith) => {
    setSelectedHadith(h);
    setLiveSharh(null);
    setAiExplanation(null);
    setMode('detail');
    
    // Fetch live explanation if it's a Dorar result or if we want external details
    const targetQuery = ('hadith' in h ? h.hadith : h.arabic).substring(0, 100);
    const searchResult = await searchHadithWithSharh(targetQuery);
    if (searchResult.length > 0 && searchResult[0].sharhMetadata?.id) {
       const sharh = await getHadithSharh(searchResult[0].sharhMetadata.id);
       setLiveSharh(sharh);
    }
  };

  const getNarrator = (h: any) => {
    const raw = h.rawi || h.english?.narrator || "";
    return getNarratorInfo(raw) || getNarratorInfo(raw, 'en');
  };

  const containerVariants = {
// ... existing UI ...
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, damping: 25, stiffness: 120 } }
  };

  return (
    <div className="pt-40 pb-32 px-6 max-w-6xl mx-auto" dir="rtl">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <div className="w-20 h-20 bg-[#7A6A53]/10 rounded-full flex items-center justify-center mx-auto mb-8 cursor-pointer" onClick={() => setMode('search')}>
          <BookOpen className="w-10 h-10 text-[#7A6A53]" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold amiri-text text-[#2D2D2D] dark:text-[#FAF8F5] mb-6 italic tracking-tight">مَكْتَبَةُ الشُّرُوحَاتِ</h1>
        <p className="text-[#8A817C] dark:text-gray-400 amiri-text text-xl max-w-2xl mx-auto opacity-80 mb-10 leading-relaxed">تَصَفَّحْ أُمَّهَاتِ الْكُتُبِ وَابْحَثْ عَنْ شُرُوحَاتِ الْأَحَادِيثِ بِالتَّفْصِيلِ.</p>

        {/* Unified Search Bar */}
        <form onSubmit={handleGlobalSearch} className="relative group max-w-2xl mx-auto mb-8">
          <div className="absolute inset-0 bg-[#7A6A53]/5 blur-xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity" />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في المتون أو الشروحات..."
            className="w-full bg-[#FAF8F5] dark:bg-[#1A1A1A] border-2 border-[#7A6A53]/20 rounded-3xl py-5 pr-14 pl-6 text-xl amiri-text focus:border-[#7A6A53] outline-none transition-all shadow-sm relative z-10 text-right"
          />
          <Search className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-[#7A6A53]/60 group-focus-within:text-[#7A6A53] transition-colors z-20" />
          <button type="submit" className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#7A6A53] text-white px-6 py-2.5 rounded-2xl font-bold amiri-text text-sm z-20 hover:bg-[#655844] transition-all">بَحْث</button>
        </form>

        <div className="flex flex-wrap justify-center gap-4">
          <button 
            onClick={() => setMode('browse')} 
            className={`px-6 py-2 rounded-full font-bold amiri-text text-sm transition-all flex items-center gap-2 ${mode !== 'search' ? 'bg-[#7A6A53] text-white' : 'bg-[#7A6A53]/10 text-[#7A6A53]'}`}
          >
            <BookIcon className="w-4 h-4" />
            تَصَفُّحُ الْمَكْتَبَةِ
          </button>
          <button 
            onClick={() => navigate('/terminology')}
            className="px-6 py-2 bg-[#FAF8F5] dark:bg-[#2D2D2D]/30 border-2 border-[#7A6A53]/10 text-[#7A6A53] rounded-full font-bold amiri-text text-sm hover:bg-[#7A6A53] hover:text-white transition-all flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            مُصْطَلَحَاتُ الْحَدِيثِ
          </button>
        </div>
      </motion.div>

      {/* Content Area */}
      <AnimatePresence mode="wait">
        {isSearching ? (
          <motion.div 
            key="loader"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <Loader2 className="w-12 h-12 text-[#7A6A53] animate-spin mb-4" />
            <p className="amiri-text text-xl text-[#7A6A53] italic">جَارٍ التَّحْمِيلُ وَالْبَحْثُ فِي الْمَصَادِرِ...</p>
          </motion.div>
        ) : mode === 'search' ? (
          <motion.div 
            key="search-results"
            variants={containerVariants} initial="hidden" animate="visible"
            className="space-y-8"
          >
            {searchResults.length > 0 ? (
              searchResults.map((res, i) => (
                <motion.div 
                  key={i} variants={itemVariants}
                  onClick={() => showDetail(res)}
                  className="bg-[#FAF8F5] dark:bg-[#1A1A1A] border-2 border-[#7A6A53]/5 p-8 rounded-[3rem] hover:border-[#7A6A53]/30 transition-all shadow-sm cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-[#7A6A53]/10 text-[#7A6A53] rounded-lg text-xs font-bold font-sans uppercase tracking-widest">{res.book}</span>
                      <span className="px-3 py-1 bg-green-500/10 text-green-600 rounded-lg text-xs font-bold amiri-text">{res.grade}</span>
                    </div>
                    <Copy onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText(res.hadith); alert("تم النسخ"); }} className="w-5 h-5 text-[#7A6A53]/40 hover:text-[#7A6A53] cursor-pointer" />
                  </div>
                  <p className="text-2xl amiri-text text-[#2D2D2D] dark:text-white leading-relaxed mb-4 line-clamp-3">« {res.hadith} »</p>
                  <div className="flex items-center gap-2 text-sm text-[#8A817C] dark:text-gray-500 amiri-text">
                    <span className="font-bold">الرَّاوِي:</span> {res.rawi}
                  </div>
                </motion.div>
              ))
            ) : query && (
              <div className="text-center py-10">
                <p className="amiri-text text-xl text-gray-400">لَمْ نَجِدْ نَتَائِجَ فِي الشُّرُوحَاتِ الْمُبَاشِرَةِ. جَرِّبِ الْبَحْثَ فِي الْمَوْسُوعَةِ.</p>
              </div>
            )}
          </motion.div>
        ) : mode === 'browse' ? (
          <motion.div 
            key="browse"
            variants={containerVariants} initial="hidden" animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {KUTUB_AL_SITTAH.map((book) => (
              <motion.div 
                key={book.id} variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => loadBook(book)}
                className="bg-[#FAF8F5] dark:bg-[#1A1A1A] border-2 border-[#7A6A53]/10 p-8 rounded-[2.5rem] group hover:border-[#7A6A53] transition-all cursor-pointer text-center"
              >
                <div className="w-12 h-12 bg-[#7A6A53]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#7A6A53] group-hover:text-white transition-all">
                  <BookIcon className="w-6 h-6 text-[#7A6A53] group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold amiri-text text-[#2D2D2D] dark:text-[#FAF8F5] mb-2">{book.arabicName}</h3>
                <p className="text-sm text-[#7A6A53] font-bold opacity-60 uppercase tracking-widest">{book.name}</p>
              </motion.div>
            ))}
          </motion.div>
        ) : mode === 'chapters' ? (
          <motion.div 
            key="chapters"
            variants={containerVariants} initial="hidden" animate="visible"
            className="space-y-8"
          >
            <div className="flex items-center justify-between border-b-2 border-[#7A6A53]/10 pb-6">
              <h3 className="text-2xl font-bold amiri-text text-[#2D2D2D] dark:text-[#FAF8F5]">{activeBook?.arabicName} - الْأَبْوَابُ</h3>
              <button onClick={() => setMode('browse')} className="px-6 py-2 border-2 border-[#7A6A53]/20 text-[#7A6A53] rounded-full font-bold amiri-text text-sm hover:bg-[#7A6A53] hover:text-white transition-all">الْعَوْدَةُ</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {chapters.map(([id, name]) => (
                <motion.button 
                  key={id} variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => selectChapter(name)}
                  className="p-5 bg-[#FAF8F5] dark:bg-[#2D2D2D]/20 border-2 border-[#7A6A53]/5 rounded-2xl text-center amiri-text hover:border-[#7A6A53] hover:bg-[#7A6A53] hover:text-white transition-all"
                >
                  <span className="text-lg font-bold">{name}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : mode === 'hadiths' ? (
          <motion.div 
            key="hadiths"
            variants={containerVariants} initial="hidden" animate="visible"
            className="space-y-6"
          >
             <div className="flex items-center justify-between border-b-2 border-[#7A6A53]/10 pb-6">
              <h3 className="text-2xl font-bold amiri-text text-[#2D2D2D] dark:text-[#FAF8F5]">{activeChapter}</h3>
              <button onClick={() => setMode('chapters')} className="px-6 py-2 bg-[#7A6A53]/10 text-[#7A6A53] rounded-full font-bold amiri-text text-sm hover:bg-[#7A6A53] hover:text-white transition-all">قائمة الأبواب</button>
            </div>
            {bookHadiths.filter(h => !activeChapter || true).slice(0, 50).map((h, i) => (
              <motion.div 
                key={i} variants={itemVariants}
                onClick={() => showDetail(h)}
                className="bg-[#FAF8F5] dark:bg-[#1A1A1A] border-2 border-[#7A6A53]/5 p-8 rounded-[3rem] hover:border-[#7A6A53]/30 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2 mb-4 text-[#7A6A53] font-bold amiri-text text-sm">
                  <span>الْحَدِيثُ رَقْمُ {h.id}</span>
                </div>
                <p className="text-xl amiri-text leading-relaxed text-[#2D2D2D] dark:text-white italic">« {h.arabic.substring(0, 200)}... »</p>
                <div className="mt-4 flex items-center gap-2 text-[#7A6A53] text-sm font-bold">
                  <span>تَفَاصِيلُ الشَّرْحِ</span>
                  <ChevronRight className="w-4 h-4 rotate-180" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="detail"
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            className="bg-[#FAF8F5] dark:bg-[#1A1A1A] border-2 border-[#7A6A53]/10 p-10 md:p-16 rounded-[4rem] relative overflow-hidden"
          >
            <button 
              onClick={() => searchResults.length > 0 ? setMode('search') : setMode('hadiths')} 
              className="absolute top-8 left-8 p-4 bg-[#7A6A53]/10 text-[#7A6A53] rounded-full hover:bg-[#7A6A53] hover:text-white transition-all"
            >
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>

            <div className="flex items-center gap-4 mb-10">
               <div className="w-14 h-14 bg-[#7A6A53]/10 rounded-2xl flex items-center justify-center">
                  <Info className="w-8 h-8 text-[#7A6A53]" />
               </div>
               <div>
                  <h3 className="text-3xl font-bold amiri-text">تَفْصِيلُ الْبَيَانِ</h3>
                  <p className="text-[#8A817C] amiri-text">مِنْ صِحَاحِ الْكَلِمِ وَشُرُوحَاتِهِ</p>
               </div>
            </div>

            <div className="mb-12 antialiased">
               <p className="text-2xl md:text-3xl amiri-text text-[#2D2D2D] dark:text-white leading-loose italic text-right border-r-8 border-[#7A6A53]/20 pr-10">
                 « {'hadith' in selectedHadith! ? selectedHadith.hadith : selectedHadith!.arabic} »
               </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
               <div className="bg-white dark:bg-[#2D2D2D]/30 p-10 rounded-[3rem] border-2 border-[#7A6A53]/5 relative overflow-hidden">
                  <h4 className="text-xl font-bold amiri-text text-[#7A6A53] mb-6 flex items-center gap-2">
                    <BookIcon className="w-5 h-5" />
                    الشَّرْحُ الْمَوْسُوعِيُّ
                  </h4>
                  <div className="text-[#5A514C] dark:text-gray-300 leading-relaxed amiri-text text-xl">
                    {liveSharh || (selectedHadith as any).explanationAr || "جَارٍ طَلَبُ الشَّرْحِ مِنَ الْمَصَادِرِ..."}
                  </div>
               </div>
               
               <div className="bg-[#7A6A53]/5 p-10 rounded-[3rem] border-2 border-[#7A6A53]/10 relative">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-xl font-bold amiri-text text-[#7A6A53] flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      تَحْلِيلُ الذَّكَاءِ الِاصْطِنَاعِيِّ
                    </h4>
                    {!aiExplanation && (
                      <button 
                        onClick={handleAiExplain}
                        disabled={isExplaining}
                        className="px-4 py-2 bg-[#7A6A53] text-white rounded-xl text-xs font-bold amiri-text hover:bg-[#655844] transition-all flex items-center gap-2"
                      >
                        {isExplaining ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                        {isExplaining ? "جَارٍ التَّوْلِيدُ..." : "اسْتَخْرِجِ الْعِبَرَ"}
                      </button>
                    )}
                  </div>
                  
                  <div className="text-[#5A514C] dark:text-gray-300 leading-relaxed amiri-text text-xl italic prose dark:prose-invert max-w-none">
                    {isExplaining ? (
                      <div className="flex flex-col items-center py-10">
                        <Loader2 className="w-8 h-8 text-[#7A6A53] animate-spin mb-4" />
                        <p className="text-sm opacity-50">جَارٍ تَحْلِيلُ مَعَانِي الْحَدِيثِ كَمَا وَرَدَتْ فِي أُمَّهَاتِ الْكُتُبِ...</p>
                      </div>
                    ) : (
                      aiExplanation || "اضْغَطْ عَلَى الزِّرِّ لِلْحُصُولِ عَلَى تَحْلِيلٍ عَمِيقٍ لِلْحَدِيثِ النَّبَوِيِّ الشَّرِيفِ بِاسْتِخْدَامِ تَقْنِيَّاتِ الذَّكَاءِ الِاصْطِنَاعِيِّ."
                    )}
                  </div>
               </div>
            </div>

            {/* Narrator Profile Section */}
            <div className="bg-[#7A6A53]/5 p-8 md:p-12 rounded-[3rem] border-2 border-[#7A6A53]/10 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#7A6A53]/5 rounded-bl-[5rem] -mr-12 -mt-12" />
               <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                  <div className={cn(
                    "w-24 h-24 rounded-full flex items-center justify-center shadow-inner",
                    getNarrator(selectedHadith)?.gender === 'female' ? "bg-pink-100 text-pink-600" : "bg-[#7A6A53]/10 text-[#7A6A53]"
                  )}>
                    <User className="w-12 h-12" />
                  </div>
                  <div className="text-center md:text-right flex-grow">
                     <span className="text-[10px] font-bold text-[#7A6A53] uppercase tracking-[0.3em] mb-2 block">عَنْ رَاوِي الْحَدِيثِ</span>
                     <h4 className="text-2xl font-bold amiri-text text-[#2D2D2D] dark:text-[#FAF8F5] mb-3">
                       {getNarrator(selectedHadith)?.nameAr || (selectedHadith as any).rawi || (selectedHadith as any).english?.narrator || "صحابي جليل"}
                     </h4>
                     <p className="text-lg amiri-text text-[#8A817C] dark:text-gray-400 italic leading-relaxed">
                       {getNarrator(selectedHadith)?.bioAr || "مِنْ كِبَارِ الصَّحَابَةِ الَّذِينَ لَازَمُوا النَّبِيَّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَنَقَلُوا لَنَا هَدْيَهُ الشَّرِيفَ بِكُلِّ أَمَانَةٍ وَإِخْلَاصٍ."}
                     </p>
                  </div>
                  <div className="flex flex-col gap-3 w-full md:w-auto">
                    <button 
                      onClick={() => {
                         const content = `« ${('hadith' in selectedHadith! ? selectedHadith.hadith : selectedHadith!.arabic)} »\nالمصدر: ${('book' in selectedHadith! ? selectedHadith.book : activeBook?.arabicName)}\nالراوي: ${getNarrator(selectedHadith)?.nameAr || "صحابي"}`;
                         navigator.clipboard.writeText(content);
                         alert("تم النسخ");
                      }}
                      className="px-8 py-3 bg-[#7A6A53] text-white rounded-2xl font-bold amiri-text transition-all hover:bg-[#655844] flex items-center justify-center gap-2"
                    >
                      <Copy className="w-4 h-4" />
                      نسخ المتن والراوي
                    </button>
                    {getNarrator(selectedHadith)?.gender === 'female' && (
                      <span className="text-center px-4 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-bold amiri-text">مِنَ الصَّحَابِيَّاتِ الْجَلِيلَاتِ</span>
                    )}
                  </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Languages(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" /></svg>
  )
}
