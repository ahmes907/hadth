import { motion } from "motion/react";
import { Book, MessageSquare, Globe, Search, ArrowLeft } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useNavigate } from "react-router-dom";

const FEATURES = [
  {
    title: "شرح السنة",
    description: "تفسير ميسر وسهل لأبيات السنة النبوية يعين على الفهم والتدبر العميق.",
    icon: MessageSquare,
    color: "blue",
    path: "/interpretation",
    soon: false
  },
  {
    title: "الموسوعة الحديثية",
    description: "أداة البحث والنسخ السريع لمختلف الأحاديث النبوية من المصادر الأصلية وبدقة عالية.",
    icon: Search,
    color: "green",
    path: "/encyclopedia",
    soon: false
  },
  {
    title: "ترجمة الحديث",
    description: "ترجمة معتمدة ودقيقة لمعاني أحاديث السنة النبوية باللغة الإنجليزية والمصادر الموثقة.",
    icon: Globe,
    color: "indigo",
    path: "/encyclopedia",
    soon: false
  },
  {
    title: "الخطوط والجماليات",
    description: "أدوات متكاملة لاختيار وتجربة أجمل الخطوط العربية لنسخ الأحاديث ونشرها.",
    icon: Book,
    color: "purple",
    path: "/design",
    soon: false
  }
];

export function FeatureSection() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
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
    <section className="py-20 px-6 max-w-7xl mx-auto" dir="rtl">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {FEATURES.map((feature) => (
          <motion.div
            key={feature.title}
            variants={itemVariants}
            whileHover={{ y: -10, transition: { duration: 0.4 } }}
            onClick={() => navigate(feature.path)}
            className={cn(
              "group relative p-8 rounded-[2.5rem] border-2 border-[#7A6A53]/5 dark:border-[#2D2D2D] bg-[#FAF8F5] dark:bg-[#2D2D2D]/30 hover:border-[#7A6A53] hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer",
              feature.soon && "opacity-80 grayscale-[0.5]"
            )}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-2xl font-bold arabic-text text-[#2D2D2D] dark:text-[#FAF8F5] transition-colors">
                    {feature.title}
                  </h3>
                  {feature.soon && (
                    <span className="text-[10px] bg-[#7A6A53]/10 text-[#7A6A53] px-2 py-0.5 rounded-full font-bold">قريباً</span>
                  )}
                </div>
                <p className="text-[#8A817C] dark:text-gray-400 text-sm leading-relaxed mb-6 arabic-text max-w-sm">
                  {feature.description}
                </p>
                <div className="flex items-center gap-2 text-[#7A6A53] dark:text-[#A3937B] font-bold text-sm arabic-text cursor-pointer">
                  <span>اكتشف المزيد</span>
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:translate-x-[-4px]" />
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-[#2D2D2D] text-[#7A6A53] dark:text-[#A3937B] group-hover:scale-110 transition-transform shadow-sm">
                <feature.icon className="w-8 h-8" />
              </div>
            </div>

            {/* Decorative background number/soon badge */}
            <div className="absolute -bottom-6 -left-6 opacity-[0.03] dark:opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
               {feature.soon ? (
                 <span className="text-9xl font-bold uppercase tracking-tighter font-mono">SOON</span>
               ) : (
                 <feature.icon className="w-48 h-48" />
               )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
