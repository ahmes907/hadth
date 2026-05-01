
export interface NarratorBio {
  nameAr: string;
  nameEn: string;
  bioAr: string;
  bioEn: string;
  gender: 'male' | 'female';
}

export const NARRATOR_BIOS: Record<string, NarratorBio> = {
  "أبي هريرة": {
    nameAr: "أبو هريرة الدوسي رضي الله عنه",
    nameEn: "Abu Hurairah (RA)",
    bioAr: "عبد الرحمن بن صخر الدوسي، سيد الحفاظ، دعا له النبي صلى الله عليه وسلم بقوة الحفظ فلم ينس شيئاً سمعه بعد ذلك. كان من أهل الصفة الفقراء، وصار من كبار فقهاء الصحابة وعلمائهم.",
    bioEn: "Abdur-Rahman ibn Sakhr ad-Dawsi. The master of memory, the Prophet (PBUH) prayed for his memory so he never forgot a narration. He was from the people of Suffah.",
    gender: 'male'
  },
  "ابن عمر": {
    nameAr: "عبد الله بن عمر بن الخطاب رضي الله عنهما",
    nameEn: "Abdullah ibn Umar (RA)",
    bioAr: "ابن الفاروق عمر، كان من أشد الناس حرصاً على اتباع أثر النبي صلى الله عليه وسلم في كل شؤونه. شهد له النبي بالصلاح، وكان من فقهاء المدينة السبعة.",
    bioEn: "The son of Umar al-Farooq. He was most diligent in following the Prophet's (PBUH) footsteps. The Prophet testified to his righteousness.",
    gender: 'male'
  },
  "عائشة": {
    nameAr: "أم المؤمنين عائشة بنت أبي بكر رضي الله عنهما",
    nameEn: "Aisha bint Abi Bakr (RA)",
    bioAr: "أحب زوجات النبي صلى الله عليه وسلم إليه، الصديقة بنت الصديق، مبرأة من فوق سبع سماوات. كانت أفقه النساء وأعلم الناس بالسنة والفرائض والطب والشعر.",
    bioEn: "The beloved wife of the Prophet (PBUH). Known for her deep intelligence and being the primary source of feminine knowledge in Islam.",
    gender: 'female'
  },
  "أنس": {
    nameAr: "أنس بن مالك الأنصاري رضي الله عنه",
    nameEn: "Anas ibn Malik (RA)",
    bioAr: "خادم رسول الله صلى الله عليه وسلم لأكثر من عشر سنين، دعا له النبي بكثرة المال والولد وطول العمر، فكان آخر من مات من الصحابة بالبصرة وكان ماله وفيراً وولده كثيراً.",
    bioEn: "The loyal servant of the Prophet (PBUH) for 10 years. The Prophet prayed for his wealth, children, and longevity.",
    gender: 'male'
  },
  "جابر": {
    nameAr: "جابر بن عبد الله الأنصاري رضي الله عنه",
    nameEn: "Jabir ibn Abdullah (RA)",
    bioAr: "شهد بيعة العقبة الثانية مع والده وهو صبي، وغزا مع النبي ثماني عشرة غزوة. صاحب القصة الشهيرة في جمل النبي وكان من أهل الفتيا وعنده حلقة علم بالمسجد النبوي.",
    bioEn: "A faithful companion from the Ansar. Witnessed many battles and had a famous scholarly circle in the Prophet's Mosque.",
    gender: 'male'
  },
  "ابن عباس": {
    nameAr: "عبد الله بن عباس رضي الله عنهما",
    nameEn: "Abdullah ibn Abbas (RA)",
    bioAr: "حبر الأمة وترجمان القرآن، دعا له النبي صلى الله عليه وسلم بالفقه في الدين وتأويل القرآن. لقب بالبحر لسعة علمه وكان مرجعاً للصحابة في معضلات المسائل.",
    bioEn: "The scholar of the Ummah and interpreter of the Quran. The Prophet (PBUH) prayed for his wisdom and understanding of the Quran.",
    gender: 'male'
  },
  "أم سلمة": {
    nameAr: "أم المؤمنين هند بنت أبي أمية رضي الله عنها",
    nameEn: "Umm Salamah (RA)",
    bioAr: "المهاجرة الجليلة، زوجة النبي صلى الله عليه وسلم، كانت من ذوات الرأي السديد والعقل الراجح، استشارها النبي يوم الحديبية فكان رأيها فتحاً وبركة على المسلمين.",
    bioEn: "The noble wife of the Prophet (PBUH). Known for her profound wisdom; the Prophet consulted her at Hudaybiyyah, and her advice was a blessing.",
    gender: 'female'
  },
  "فاطمة": {
    nameAr: "فاطمة بنت رسول الله رضي الله عنها",
    nameEn: "Fatima bint Rasulullah (RA)",
    bioAr: "بنت النبي صلى الله عليه وسلم وسيدة نساء أهل الجنة، كانت أشبه الناس بمشية النبي وكلامه، لقبت بالزهراء والبتول لعظيم فضلها وعبادتها وطهارتها.",
    bioEn: "The daughter of the Prophet (PBUH) and the leader of women in Paradise. She resembled the Prophet most in his walk and speech.",
    gender: 'female'
  },
  "عمر بن الخطاب": {
    nameAr: "عمر بن الخطاب الفاروق رضي الله عنه",
    nameEn: "Umar ibn Al-Khattab (RA)",
    bioAr: "ثاني الخلفاء الراشدين، فرق الله به بين الحق والباطل، شهد له النبي صلى الله عليه وسلم بأن الحق على لسانه وقلبه، وكان مثالاً للعدل والقوة في دين الله.",
    bioEn: "The second Caliph, Al-Faruq, the one who distinguishes truth from falsehood. The Prophet (PBUH) said truth resides on his tongue.",
    gender: 'male'
  },
  "أبو بكر": {
    nameAr: "أبو بكر الصديق رضي الله عنه",
    nameEn: "Abu Bakr Al-Siddiq (RA)",
    bioAr: "أول الخلفاء الراشدين، ورفيق النبي في الهجرة، صدق النبي حين كذبه الناس، وكان أحب الرجال إليه، تميز بالصدق والبذل والحكمة.",
    bioEn: "The first Caliph, the Prophet's companion in the Hijrah, the first man to believe in his message. Known for his unwavering faith and generosity.",
    gender: 'male'
  }
};

export function normalizeArabic(text: string): string {
  // Simple normalization: remove tashkeel and unify characters
  return text
    .replace(/[\u064B-\u0652\u0640]/g, "") // Remove harakat and tatweel
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

export function getNarratorInfo(rawNarrator: string, lang: 'ar' | 'en' = 'ar') {
  const normalizedInput = lang === 'ar' ? normalizeArabic(rawNarrator) : rawNarrator.toLowerCase();
  
  for (const key in NARRATOR_BIOS) {
    const normalizedKey = normalizeArabic(key);
    if (normalizedInput.includes(normalizedKey) || (lang === 'en' && rawNarrator.toLowerCase().includes(key.toLowerCase()))) {
      return NARRATOR_BIOS[key];
    }
  }
  return null;
}
