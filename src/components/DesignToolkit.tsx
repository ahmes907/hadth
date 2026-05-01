import { motion } from "motion/react";
import { Paintbrush, FileJson, Type, Layout, ArrowUpRight } from "lucide-react";

const ASSETS = [
  { name: "زخارف إسلامية حرة", type: "SVG", price: "مجاني", icon: <Paintbrush className="w-5 h-5" /> },
  { name: "خطوط الكتابة النبوية (الأميري)", type: "TTF", price: "مجاني", icon: <Type className="w-5 h-5" /> },
  { name: "قوالب التواصل الاجتماعي", type: "PSD", price: "مجاني", icon: <Layout className="w-5 h-5" /> },
];

export function DesignToolkit() {
  const downloadAsset = (name: string) => {
    alert(`جاري تجهيز تحميل: ${name}`);
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto" dir="rtl">
      <div className="bg-[#2D2D2D] text-[#FAF8F5] rounded-[2.5rem] p-10 md:p-16 border border-[#1A1A1A] relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
           <div className="text-[15rem] leading-none amiri-text italic rotate-12">يا رب</div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-3xl md:text-5xl font-bold amiri-text italic">ملحق التصميم والزخارف</h2>
              <span className="text-[10px] bg-[#7A6A53] px-3 py-1 rounded-full font-bold uppercase tracking-widest">جديد</span>
            </div>
            <p className="text-lg opacity-80 mb-10 leading-relaxed arabic-text max-w-md amiri-text">
              أدوات ومصادر بصرية للمصممين والناشرين لنشر السنة النبوية الشريفة بهوية بصرية راقية ومعاصرة، تتضمن الخط الأميري الأصيل والزخارف الإسلامية المتنوعة.
            </p>
            <button className="px-8 py-4 bg-[#7A6A53] hover:bg-[#655844] text-white rounded-2xl font-bold transition-all shadow-lg shadow-black/20 arabic-text">
              تحميل حزمة الهوية البصرية (SVG)
            </button>
          </div>

          <div className="space-y-4">
            {ASSETS.map((asset, idx) => (
              <motion.div 
                key={asset.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                onClick={() => downloadAsset(asset.name)}
                className="group flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#7A6A53]/20 flex items-center justify-center text-xs font-bold text-[#A3937B]">
                    {asset.type}
                  </div>
                  <div>
                    <h4 className="font-bold arabic-text amiri-text">{asset.name}</h4>
                    <span className="text-[10px] opacity-40 uppercase tracking-widest">{asset.price}</span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-40 transition-opacity translate-x-4 group-hover:translate-x-0 transition-transform" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
