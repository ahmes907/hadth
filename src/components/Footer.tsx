import { Twitter, Instagram, Youtube, Facebook, Send } from "lucide-react";
import { useState, useEffect } from "react";
import { db } from "../lib/firebase";
import { doc, getDoc, updateDoc, onSnapshot, setDoc } from "firebase/firestore";

export function Footer() {
  const [visitorCount, setVisitorCount] = useState(0);

  useEffect(() => {
    if (!db) return;
    
    const statsRef = doc(db, 'stats', 'global');
    
    const incrementCount = async () => {
      try {
        const snap = await getDoc(statsRef);
        if (snap.exists()) {
          await updateDoc(statsRef, {
            visitorCount: snap.data().visitorCount + 1
          });
        } else {
          await setDoc(statsRef, { visitorCount: 1 });
        }
      } catch (e) {
        console.error("Error updating counter:", e);
      }
    };

    const hasVisited = sessionStorage.getItem('has_visited');
    if (!hasVisited) {
      incrementCount();
      sessionStorage.setItem('has_visited', 'true');
    }

    const unsubscribe = onSnapshot(statsRef, (snap) => {
      if (snap.exists()) {
        setVisitorCount(snap.data().visitorCount);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <footer className="border-t border-[#E5E0D5] dark:border-[#2D2D2D] bg-[#FAF8F5] dark:bg-[#0a0a0a] pt-20 pb-10 px-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-20">
          <div className="flex flex-col items-start text-right">
             <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#7A6A53] flex items-center justify-center text-white font-bold text-2xl amiri-text">ن</div>
                <div className="flex flex-col items-start translate-y-1">
                  <span className="text-xl font-bold text-[#7A6A53] dark:text-[#A3937B] amiri-text italic">النَّاسِخُ لِسُنَّةِ النَّبِيِّ</span>
                  <span className="text-xs text-gray-400 font-bold italic tracking-wide lowercase">AL NASIK SUNNAH</span>
                </div>
             </div>
             <p className="text-[#8A817C] dark:text-gray-400 text-lg leading-relaxed max-w-lg arabic-text amiri-text italic">
               « مَوْقِعُ النَّاسِخِ هُوَ مُبَادَرَةٌ رَقْمِيَّةٌ مُتَمَيِّزَةٌ تَهْدِفُ إِلَى تَقْدِيمِ السُّنَّةِ النَّبَوِيَّةِ الشَّرِيفَةِ وَتُرَاثِ الْحَدِيثِ النَّبَوِيِّ بِأَفْضَلِ صُورَةٍ تَقْنِيَّةٍ وَجَمَالِيَّةٍ، مَعَ التَّرْكِيزِ عَلَى دِقَّةِ الرَّسْمِ وَسَلَامَةِ النَّصِّ وَتَوْفِيرِ أَدَوَاتِ الْبَحْثِ الذَّكِيِّ لِخِدْمَةِ طُلَّابِ الْعِلْمِ وَالْبَاحِثِينَ فِي جَمِيعِ أَنْحَاءِ الْعَالَمِ. »
             </p>
             <div className="flex items-center gap-4 mt-8">
               <div className="p-3 bg-white dark:bg-[#1A1A1A] rounded-full border border-[#E5E0D5] dark:border-[#2D2D2D] hover:border-[#7A6A53] cursor-pointer transition-all">
                 <Twitter className="w-4 h-4 text-[#7A6A53]" />
               </div>
               <div className="p-3 bg-white dark:bg-[#1A1A1A] rounded-full border border-[#E5E0D5] dark:border-[#2D2D2D] hover:border-[#7A6A53] cursor-pointer transition-all">
                 <Instagram className="w-4 h-4 text-[#7A6A53]" />
               </div>
               <div className="p-3 bg-white dark:bg-[#1A1A1A] rounded-full border border-[#E5E0D5] dark:border-[#2D2D2D] hover:border-[#7A6A53] cursor-pointer transition-all">
                 <Youtube className="w-4 h-4 text-[#7A6A53]" />
               </div>
               <div className="p-3 bg-white dark:bg-[#1A1A1A] rounded-full border border-[#E5E0D5] dark:border-[#2D2D2D] hover:border-[#7A6A53] cursor-pointer transition-all">
                 <Facebook className="w-4 h-4 text-[#7A6A53]" />
               </div>
               <div className="p-3 bg-white dark:bg-[#1A1A1A] rounded-full border border-[#E5E0D5] dark:border-[#2D2D2D] hover:border-[#7A6A53] cursor-pointer transition-all">
                 <Send className="w-4 h-4 text-[#7A6A53]" />
               </div>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-10">
            <div>
              <h4 className="font-bold text-[#7A6A53] dark:text-[#A3937B] mb-6 arabic-text">+ أَقْسَامُ الْمَوْقِعِ</h4>
              <ul className="space-y-4">
                <li className="text-[#8A817C] dark:text-gray-400 text-sm hover:text-[#7A6A53] transition-colors cursor-pointer amiri-text italic">عَنِ الْمَوْقِعِ</li>
                <li className="text-[#8A817C] dark:text-gray-400 text-sm hover:text-[#7A6A53] transition-colors cursor-pointer amiri-text italic">مَنْ أَنَا</li>
                <li className="text-[#8A817C] dark:text-gray-400 text-sm hover:text-[#7A6A53] transition-colors cursor-pointer amiri-text italic">سِيَاسَةُ الْخُصُوصِيَّةِ</li>
                <li className="text-[#8A817C] dark:text-gray-400 text-sm hover:text-[#7A6A53] transition-colors cursor-pointer amiri-text italic">تَوَاصَلْ مَعَنَا</li>
              </ul>
            </div>
            <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-[#1A1A1A] rounded-3xl border border-[#E5E0D5] dark:border-[#2D2D2D] relative group overflow-hidden">
               <div className="absolute top-0 right-0 w-full h-full bg-[#7A6A53]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
               <div className="text-3xl font-bold text-[#7A6A53] dark:text-[#A3937B] mb-2 font-mono relative z-10">{visitorCount.toLocaleString()}</div>
               <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold relative z-10">زَائِرٌ مُنْذُ الِانْطِلَاقِ</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-[#E5E0D5] dark:border-[#2D2D2D]">
          <p className="text-[9px] text-[#8A817C] uppercase tracking-[0.2em] font-bold">
            © {new Date().getFullYear()} Ahmed Elgharib — All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[9px] text-[#7A6A53] font-bold uppercase tracking-widest cursor-pointer hover:underline">English Version</span>
            <span className="text-[9px] text-[#8A817C] uppercase tracking-[0.2em] font-bold">MADE WITH DEVOTION FOR THE SUNNAH</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
