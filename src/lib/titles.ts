/* Lecture-topic subtitles shown on list/search/plan pages.
   Map "<base>|<n>" -> { e:English, a:Arabic }, e.g. "3rd-year/3rd-s2/ocd|2". Edit freely.
   `l` overrides the card's heading, which otherwise reads "<Kind> <number>".
   Extras need it: "CBL 1" and "Flipped Class 1" say what the item is, where
   "Extra 1" and "Extra 2" only say where it sits in the list. */
export type TitleEntry = { e: string; a: string; l?: { e: string; a: string } };
export const TITLES: Record<string, TitleEntry> = {
  "4th-year/4th-s1/fixed|1": {
    "e": "Introduction & Fixed Restorations",
    "a": "مقدّمة والتعويضات الثابتة"
  },
  "4th-year/4th-s1/fixed|2": {
    "e": "Alginate Impressions & Diagnostic Casts",
    "a": "طبعات الألجينات والنماذج التشخيصية"
  },
  "4th-year/4th-s1/fixed|3": {
    "e": "Articulators & Face-bows",
    "a": "المُطبِقات وأقواس الوجه"
  },
  "4th-year/4th-s1/fixed|4": {
    "e": "Principles of Tooth Preparation I",
    "a": "مبادئ تحضير السنّ 1"
  },
  "4th-year/4th-s1/fixed|5": {
    "e": "Principles of Tooth Preparation II",
    "a": "مبادئ تحضير السنّ 2"
  },
  "4th-year/4th-s1/fixed|6": {
    "e": "Preparations for Full Metal Crowns",
    "a": "تحضيرات التيجان المعدنية الكاملة"
  },
  "4th-year/4th-s1/fixed|7": {
    "e": "Fundamentals of Occlusion I",
    "a": "أساسيات الإطباق 1"
  },
  "4th-year/4th-s1/fixed|8": {
    "e": "Fundamentals of Occlusion II",
    "a": "أساسيات الإطباق 2"
  },
  "4th-year/4th-s1/fixed|9": {
    "e": "Provisional Restorations",
    "a": "الترميمات المؤقّتة"
  },
  "4th-year/4th-s1/fixed|10": {
    "e": "Impression Materials III (Elastomeric)",
    "a": "مواد الطبعة 3 (المطّاطية)"
  },
  "4th-year/4th-s1/fixed|11": {
    "e": "Final Impression Techniques",
    "a": "تقنيات الطبعة"
  },
  "4th-year/4th-s1/removable|1": {
    "e": "Introduction to Prosthodontics",
    "a": "مقدّمة في الاستعاضة السنّية"
  },
  "4th-year/4th-s1/removable|2": {
    "e": "Anatomy of the Edentulous Mouth",
    "a": "تشريح الفم عديم الأسنان"
  },
  "4th-year/4th-s1/removable|3": {
    "e": "Impression Materials I",
    "a": "مواد الطبعة 1"
  },
  "4th-year/4th-s1/removable|4": {
    "e": "Impression Materials II (Hydrocolloids)",
    "a": "مواد الطبعة 2 (الهيدروكولويد)"
  },
  "4th-year/4th-s1/removable|5": {
    "e": "Stock Trays & Diagnostic Casts",
    "a": "الحوامل الجاهزة والنماذج التشخيصية"
  },
  "4th-year/4th-s1/removable|6": {
    "e": "Gypsum Products",
    "a": "منتجات الجبس"
  },
  "4th-year/4th-s1/removable|7": {
    "e": "Custom Impression Trays & Master Casts",
    "a": "الحوامل الخاصّة والنماذج الرئيسية"
  },
  "4th-year/4th-s1/removable|8": {
    "e": "Recording Bases & Occlusion Rims",
    "a": "القواعد التسجيلية وحواف الإطباق"
  },
  "4th-year/4th-s1/removable|9": {
    "e": "Mandibular Movements",
    "a": "حركات الفكّ السفلي"
  },
  "4th-year/4th-s1/removable|10": {
    "e": "Articulators I — Uses & Average-Value Types",
    "a": "المطابقات 1 — الاستعمالات والأنواع ذات القيمة المتوسّطة"
  },
  "4th-year/4th-s1/removable|11": {
    "e": "Articulators II — Arcon, Adjustable Types & Facebows",
    "a": "المطابقات 2 — الأركونية والقابلة للضبط والأقواس الوجهية"
  },
  "4th-year/4th-s1/removable|12": {
    "e": "Arrangement of Anterior Teeth",
    "a": "ترتيب الأسنان الأمامية"
  },
  "4th-year/4th-s1/removable|13": {
    "e": "Arrangement of Posterior Teeth & Balanced Articulation",
    "a": "ترتيب الأسنان الخلفية والتمفصل المتوازن"
  },
  "4th-year/4th-s1/removable|14": {
    "e": "Processing Complete Dentures",
    "a": "تصنيع الأجهزة الكاملة"
  },
  "4th-year/4th-s1/endodontics|1": {
    "e": "Scope of Endodontics & Root-Canal Treatment",
    "a": "مجال علاج الجذور ومعالجة القنوات"
  },
  "4th-year/4th-s1/endodontics|2": {
    "e": "Anatomy of the Pulpal Space",
    "a": "تشريح حجرة اللبّ"
  },
  "4th-year/4th-s1/endodontics|3": {
    "e": "Endodontic Access Opening I",
    "a": "الفتحة اللبّية 1"
  },
  "4th-year/4th-s1/endodontics|4": {
    "e": "Endodontic Instruments & Rubber Dam Isolation",
    "a": "الأدوات اللبّية وعزل الحاجز المطّاطي"
  },
  "4th-year/4th-s1/endodontics|5": {
    "e": "Working Length Determination",
    "a": "تحديد الطول العامل"
  },
  "4th-year/4th-s1/endodontics|6": {
    "e": "Cleaning & Shaping I — Instrumentation",
    "a": "التنظيف والتشكيل 1 — التجهيز"
  },
  "4th-year/4th-s1/endodontics|7": {
    "e": "Obturation I — Materials & Lateral Compaction",
    "a": "الحشو 1 — الموادّ والتكثيف الجانبي"
  },
  "4th-year/4th-s1/endodontics|8": {
    "e": "Cleaning & Shaping II — Irrigants",
    "a": "التنظيف والتشكيل 2 — المرويات"
  },
  "4th-year/4th-s1/endodontics|9": {
    "e": "Cleaning & Shaping III — NiTi Rotary & Procedural Errors",
    "a": "التنظيف والتشكيل 3 — المبارد الدوّارة والأخطاء الإجرائية"
  },
  "4th-year/4th-s1/periodontics|1": {
    "e": "Biofilm & Periodontal Microbiology",
    "a": "الغشاء الحيوي وميكروبيولوجيا اللثة"
  },
  "4th-year/4th-s1/periodontics|2": {
    "e": "Gingival Inflammation & Clinical Features of Gingivitis",
    "a": "التهاب اللثة والملامح السريرية لالتهاب اللثة"
  },
  "4th-year/4th-s1/periodontics|3": {
    "e": "Dental Calculus & Other Predisposing Factors",
    "a": "القلح السنّي والعوامل المهيّئة الأخرى"
  },
  "4th-year/4th-s1/periodontics|4": {
    "e": "Periodontal Pockets & Bone Loss Patterns",
    "a": "الجيوب اللثوية وأنماط فقد العظم"
  },
  "4th-year/4th-s1/periodontics|5": {
    "e": "Periodontal Instruments & Sharpening",
    "a": "أدوات الدواعم وشحذها"
  },
  "4th-year/4th-s1/periodontics|6": {
    "e": "Clinical Risk Assessment",
    "a": "تقييم الخطورة السريرية"
  },
  "4th-year/4th-s1/periodontics|7": {
    "e": "Classification of Periodontal Diseases 1",
    "a": "تصنيف الأمراض حول السنّية 1"
  },
  "4th-year/4th-s1/periodontics|8": {
    "e": "Classification of Periodontal Diseases 2",
    "a": "تصنيف الأمراض حول السنّية 2"
  },
  "4th-year/4th-s1/periodontics|9": {
    "e": "Periodontal Prognosis & Treatment Planning",
    "a": "الإنذار حول السنّي وتخطيط المعالجة"
  },
  "4th-year/4th-s1/periodontics|10": {
    "e": "Phase 1 Periodontal Therapy",
    "a": "المعالجة حول السنّية المرحلة 1"
  },
  "4th-year/4th-s1/periodontics|11": {
    "e": "Scaling and Root Planing 2",
    "a": "التقليح وتسوية الجذر 2"
  },
  "4th-year/4th-s1/periodontics|12": {
    "e": "Mechanical Plaque Control",
    "a": "التحكّم الميكانيكي باللويحة"
  },
  "4th-year/4th-s1/periodontics|13": {
    "e": "Chemical Plaque Control",
    "a": "التحكّم الكيميائي باللويحة"
  },
  "4th-year/4th-s1/periodontics|14": {
    "e": "Furcation Involvement",
    "a": "إصابة المفترق الجذري"
  },
  "4th-year/4th-s1/oral-surgery|1": {
    "e": "Instruments in Oral Surgery",
    "a": "أدوات جراحة الفم"
  },
  "4th-year/4th-s1/oral-surgery|2": {
    "e": "Principles of Simple Extraction",
    "a": "مبادئ القلع البسيط"
  },
  "4th-year/4th-s1/oral-surgery|3": {
    "e": "Extraction Techniques",
    "a": "تقنيات قلع الأسنان"
  },
  "4th-year/4th-s1/oral-surgery|4": {
    "e": "Complications of Exodontia",
    "a": "اختلاطات القلع"
  },
  "4th-year/4th-s1/oral-surgery|5": {
    "e": "Postoperative Complications",
    "a": "الاختلاطات التالية للعمل الجراحي"
  },
  "4th-year/4th-s1/fixed|12": {
    "e": "Porcelain-Fused-to-Metal Crowns",
    "a": "التيجان الخزفية الملتحمة بالمعدن"
  },
  "4th-year/4th-s1/fixed|13": {
    "e": "Working Cast and Dies",
    "a": "النموذج العملي والقوالب"
  },
  "4th-year/4th-s1/fixed|14": {
    "e": "Dental Waxes",
    "a": "الشموع السنّية"
  },
  "4th-year/4th-s1/fixed|15": {
    "e": "Wax Patterns & Metal Framework Design",
    "a": "أنماط الشمع وتصميم الهيكل المعدني"
  },
  "4th-year/4th-s1/operative|1": {
    "e": "Examination, Diagnosis & Treatment Planning I",
    "a": "الفحص والتشخيص وتخطيط العلاج 1"
  },
  "4th-year/4th-s1/operative|2": {
    "e": "Examination, Diagnosis & Treatment Planning II",
    "a": "الفحص والتشخيص وتخطيط العلاج 2"
  },
  "4th-year/4th-s1/operative|5": {
    "e": "Pulpal Reaction to Caries & Procedures",
    "a": "استجابة اللبّ للنخر والإجراءات"
  },
  "4th-year/4th-s1/research|1": {
    "e": "Introduction to Medical Research",
    "a": "مقدمة في البحث الطبي"
  },
  "4th-year/4th-s1/research|2": {
    "e": "Concepts of Evidence-Based Medicine",
    "a": "مفاهيم الطب المبني على البيّنة"
  },
  "4th-year/4th-s1/research|3": {
    "e": "Research Ethics",
    "a": "أخلاقيات البحث العلمي"
  },
  "4th-year/4th-s1/research|4": {
    "e": "The Ethical Approval Process",
    "a": "عملية الموافقة الأخلاقية"
  },
  "4th-year/4th-s1/research|5": {
    "e": "Literature Review & Searching",
    "a": "المراجعة الأدبية والبحث"
  },
  "4th-year/4th-s1/research|6": {
    "e": "Information Resources & Referencing",
    "a": "مصادر المعلومات والتوثيق"
  },
  "4th-year/4th-s1/research|7": {
    "e": "The Research Process",
    "a": "عملية البحث العلمي"
  },
  "4th-year/4th-s1/research|8": {
    "e": "Types of Data in Medical Research",
    "a": "أنواع البيانات في البحث الطبي"
  },
  "4th-year/4th-s1/research|9": {
    "e": "Study Design I — Observational Designs",
    "a": "تصميم الدراسة 1 — التصاميم الرصدية"
  },
  "4th-year/4th-s1/research|10": {
    "e": "Study Design II — Experimental Studies",
    "a": "تصميم الدراسة 2 — الدراسات التجريبية"
  },
  "4th-year/4th-s1/research|11": {
    "e": "Sample Size",
    "a": "حجم العيّنة"
  },
  "4th-year/4th-s1/research|12": {
    "e": "Sampling Designs",
    "a": "تصاميم المعاينة"
  },
  "4th-year/4th-s1/research|13": {
    "e": "Data Collection Tools & Methods",
    "a": "أدوات وطرائق جمع البيانات"
  },
  "4th-year/4th-s1/research|14": {
    "e": "Central Tendency and Dispersion",
    "a": "النزعة المركزية والتشتّت"
  },
  "4th-year/4th-s1/research|15": {
    "e": "The Normal Distribution Curve",
    "a": "منحني التوزيع الطبيعي"
  },
  "4th-year/4th-s1/research|16": {
    "e": "Data Presentation",
    "a": "عرض البيانات"
  },
  "4th-year/4th-s1/research|17": {
    "e": "Hypothesis Testing",
    "a": "اختبار الفرضيات"
  },
  "4th-year/4th-s1/research|18": {
    "e": "Tests of Significance",
    "a": "اختبارات المعنوية"
  },
  "4th-year/4th-s1/research|19": {
    "e": "Correlation & Regression Analysis",
    "a": "تحليل الارتباط والانحدار"
  },
  "4th-year/4th-s1/research|20": {
    "e": "EBM — Diagnostic Tests & Treatment Effect",
    "a": "الطب المبني على البيّنة — الاختبارات التشخيصية وأثر العلاج"
  },
  "4th-year/4th-s1/research|21": {
    "e": "25 MCQs for the Final Exam",
    "a": "25 سؤال اختيار من متعدّد للامتحان النهائي",
    "l": { "e": "Formative Exam", "a": "الامتحان التكويني" }
  },
  "3rd-year/3rd-s1/ocih|1": {
    "e": "Anatomy of Salivary Glands",
    "a": "تشريح الغدد اللعابية"
  },
  "3rd-year/3rd-s1/ocih|10": {
    "e": "Tooth Root Formation",
    "a": "تكوين جذر السن"
  },
  "3rd-year/3rd-s1/ocih|11": {
    "e": "Development and Anatomy of the TMJ",
    "a": "تطور وتشريح المفصل الصدغي الفكي"
  },
  "3rd-year/3rd-s1/ocih|12": {
    "e": "Jaw Movements and Functions of the TMJ",
    "a": "حركات الفك ووظائف المفصل الصدغي الفكي"
  },
  "3rd-year/3rd-s1/ocih|13": {
    "e": "Anatomy & Functions of the Maxillary Sinus",
    "a": "تشريح ووظائف الجيب الفكي العلوي"
  },
  "3rd-year/3rd-s1/ocih|14": {
    "e": "Diseases of the Maxillary Sinus",
    "a": "أمراض الجيب الفكي العلوي"
  },
  "3rd-year/3rd-s1/ocih|15": {
    "e": "Dental Enamel",
    "a": "مينا الأسنان"
  },
  "3rd-year/3rd-s1/ocih|16": {
    "e": "Dental Enamel: Microscopic Structures",
    "a": "مينا الأسنان: التركيبات المجهرية"
  },
  "3rd-year/3rd-s1/ocih|17": {
    "e": "Amelogenesis: The Formation of Enamel",
    "a": "تَكَوُّن المينا: عملية تكوين المينا"
  },
  "3rd-year/3rd-s1/ocih|18": {
    "e": "Dentin Structure and Development",
    "a": "بنية العاج وتطوره"
  },
  "3rd-year/3rd-s1/ocih|19": {
    "e": "Classification and Age Changes of Dentin",
    "a": "تصنيف وتغيرات العاج مع تقدم العمر"
  },
  "3rd-year/3rd-s1/ocih|2": {
    "e": "Histology & Embryology of Salivary Glands",
    "a": "علم الأنسجة والأجنة للغدد اللعابية"
  },
  "3rd-year/3rd-s1/ocih|20": {
    "e": "Dentin",
    "a": "العاج"
  },
  "3rd-year/3rd-s1/ocih|21": {
    "e": "Cementum",
    "a": "الملاط السني"
  },
  "3rd-year/3rd-s1/ocih|22": {
    "e": "Clinical Importance and Properties of Cementum",
    "a": "الأهمية السريرية وخصائص الملاط"
  },
  "3rd-year/3rd-s1/ocih|23": {
    "e": "Cementum: Structure, Types, and Junctions",
    "a": "الملاط السني: التركيب والأنواع والوصلات"
  },
  "3rd-year/3rd-s1/ocih|24": {
    "e": "Periodontal Ligament (PDL) - Anatomy and Histology",
    "a": "رباط دواعم السن (PDL) - التشريح والأنسجة"
  },
  "3rd-year/3rd-s1/ocih|25": {
    "e": "Periodontal Ligament: Development and Function",
    "a": "رباط دواعم السن: التطور والوظيفة"
  },
  "3rd-year/3rd-s1/ocih|26": {
    "e": "Periodontal Ligament (PDL) Morphology",
    "a": "مورفولوجيا الرباط حول السني"
  },
  "3rd-year/3rd-s1/ocih|27": {
    "e": "Normal Periodontium",
    "a": "دواعم السن الطبيعية"
  },
  "3rd-year/3rd-s1/ocih|28": {
    "e": "Radiographic Anatomy of Tooth Structure",
    "a": "التشريح الإشعاعي لتركيب السن"
  },
  "3rd-year/3rd-s1/ocih|29": {
    "e": "Radiographic Anatomy of the Jaws",
    "a": "التشريح الإشعاعي للفكين"
  },
  "3rd-year/3rd-s1/ocih|3": {
    "e": "Histology of Salivary Glands",
    "a": "نسيج الغدد اللعابية"
  },
  "3rd-year/3rd-s1/ocih|30": {
    "e": "Oral Mucous Membrane (OMM)",
    "a": "الغشاء المخاطي الفموي (OMM)"
  },
  "3rd-year/3rd-s1/ocih|31": {
    "e": "Oral Mucous Membrane (Part 2): Epithelium",
    "a": "الغشاء المخاطي الفموي (الجزء 2): الظهارة"
  },
  "3rd-year/3rd-s1/ocih|32": {
    "e": "Histology of Buccal Mucosa & Lip",
    "a": "أنسجة الغشاء المخاطي الخدي والشفاه"
  },
  "3rd-year/3rd-s1/ocih|33": {
    "e": "Lining Mucosa (Oral Histology)",
    "a": "الغشاء المخاطي المبطن (أنسجة الفم)"
  },
  "3rd-year/3rd-s1/ocih|34": {
    "e": "The Tongue & Taste Buds",
    "a": "اللسان وبراعم التذوق"
  },
  "3rd-year/3rd-s1/ocih|35": {
    "e": "Histology of the Tongue",
    "a": "علم الأنسجة للسان"
  },
  "3rd-year/3rd-s1/ocih|36": {
    "e": "Oral Mucous Membrane & Gingiva",
    "a": "الغشاء المخاطي للفم واللثة"
  },
  "3rd-year/3rd-s1/ocih|37": {
    "e": "Hard Palate and Gingiva",
    "a": "الحنك الصلب واللثة"
  },
  "3rd-year/3rd-s1/ocih|38": {
    "e": "Anatomy and Histology of Dental Pulp",
    "a": "تشريح وهستولوجيا لب السن"
  },
  "3rd-year/3rd-s1/ocih|39": {
    "e": "Alveolar Bone Structure & Histology",
    "a": "بنية ونسيج العظم السنخي"
  },
  "3rd-year/3rd-s1/ocih|4": {
    "e": "Saliva: Composition, Functions, and Clinical Significance",
    "a": "اللعاب: التركيب، الوظائف، والأهمية السريرية"
  },
  "3rd-year/3rd-s1/ocih|40": {
    "e": "Eruption of Teeth",
    "a": "بزوغ الأسنان"
  },
  "3rd-year/3rd-s1/ocih|41": {
    "e": "Tooth Shedding Mechanism & Clinical Abnormalities",
    "a": "آلية سقوط الأسنان والظواهر السريرية غير الطبيعية"
  },
  "3rd-year/3rd-s1/ocih|5": {
    "e": "Physiology and Clinical Aspects of Saliva",
    "a": "فسيولوجيا اللعاب وجوانبه السريرية"
  },
  "3rd-year/3rd-s1/ocih|6": {
    "e": "Development of Tooth — Part 1",
    "a": "تطوّر الأسنان — الجزء الأول"
  },
  "3rd-year/3rd-s1/ocih|7": {
    "e": "Development of Tooth — Part 2",
    "a": "تطوّر الأسنان — الجزء الثاني"
  },
  "3rd-year/3rd-s1/ocih|8": {
    "e": "Development of Tooth — Part 3",
    "a": "تطوّر الأسنان — الجزء الثالث"
  },
  "3rd-year/3rd-s1/ocih|9": {
    "e": "Tooth Development (Odontogenesis)",
    "a": "تطور الأسنان (التخلق السني)"
  },
  "3rd-year/3rd-s1/pathology|1": {
    "e": "Introduction to Pathology",
    "a": "مقدمة في علم الأمراض"
  },
  "3rd-year/3rd-s1/pathology|10": {
    "e": "Fracture Healing",
    "a": "التئام الكسور"
  },
  "3rd-year/3rd-s1/pathology|11": {
    "e": "Osteomyelitis",
    "a": "التهاب العظم والنقي"
  },
  "3rd-year/3rd-s1/pathology|2": {
    "e": "Cellular Adaptations",
    "a": "التكيف الخلوي"
  },
  "3rd-year/3rd-s1/pathology|3": {
    "e": "Pathologic Calcification and Intracellular Accumulations",
    "a": "التكلس المرضي والتراكمات داخل الخلايا"
  },
  "3rd-year/3rd-s1/pathology|4": {
    "e": "Cell Injury",
    "a": "إصابة الخلية"
  },
  "3rd-year/3rd-s1/pathology|5": {
    "e": "Irreversible Cell Injury: Necrosis, Apoptosis, and Gangrene",
    "a": "إصابة الخلية غير القابلة للعكس: النخر، الموت المبرمج، والغرغرينا"
  },
  "3rd-year/3rd-s1/pathology|6": {
    "e": "Acute Inflammation",
    "a": "الالتهاب الحاد"
  },
  "3rd-year/3rd-s1/pathology|7": {
    "e": "Chronic Inflammation",
    "a": "الالتهاب المزمن"
  },
  "3rd-year/3rd-s1/pathology|8": {
    "e": "Tuberculosis & Actinomycosis",
    "a": "السل وداء الشعيات"
  },
  "3rd-year/3rd-s1/pathology|9": {
    "e": "Tissue Repair and Wound Healing",
    "a": "إصلاح الأنسجة والتئام الجروح"
  },
  "3rd-year/3rd-s1/pharmacology|1": {
    "e": "Drug Administration & Distribution",
    "a": "إعطاء الدواء وتوزيعه"
  },
  "3rd-year/3rd-s1/pharmacology|10": {
    "e": "Analgesics (Opioids &amp; NSAIDs)",
    "a": "المسكنات (الأفيونيات ومضادات الالتهاب غير الستيرويدية)"
  },
  "3rd-year/3rd-s1/pharmacology|11": {
    "e": "Anti-epileptics, Antidepressants, and Antipsychotics",
    "a": "مضادات الصرع، مضادات الاكتئاب، ومضادات الذهان"
  },
  "3rd-year/3rd-s1/pharmacology|12": {
    "e": "Coagulants and Anticoagulants",
    "a": "مخثرات الدم ومضادات التخثر"
  },
  "3rd-year/3rd-s1/pharmacology|13": {
    "e": "Diabetes Mellitus & Peptic Ulcer Pharmacotherapy",
    "a": "العلاج الدوائي للسكري والقرحة الهضمية"
  },
  "3rd-year/3rd-s1/pharmacology|14": {
    "e": "Drug Treatment of Asthma & Oral Side Effects",
    "a": "العلاج الدوائي للربو والآثار الجانبية الفموية"
  },
  "3rd-year/3rd-s1/pharmacology|2": {
    "e": "Drug Metabolism and Excretion",
    "a": "استقلاب وإخراج الأدوية"
  },
  "3rd-year/3rd-s1/pharmacology|3": {
    "e": "General Pharmacodynamics",
    "a": "الديناميكا الدوائية العامة"
  },
  "3rd-year/3rd-s1/pharmacology|4": {
    "e": "Drug-Receptor Interactions & Adverse Reactions",
    "a": "تفاعلات الدواء والمستقبلات والتفاعلات الدوائية الضارة"
  },
  "3rd-year/3rd-s1/pharmacology|5": {
    "e": "Drug-Drug & Drug-Food Interactions",
    "a": "التفاعلات الدوائية-الدوائية والدوائية-الغذائية"
  },
  "3rd-year/3rd-s1/pharmacology|6": {
    "e": "Drugs in Pregnancy & Dentistry",
    "a": "الأدوية في الحمل وطب الأسنان"
  },
  "3rd-year/3rd-s1/pharmacology|7": {
    "e": "Adrenergic Drugs",
    "a": "الأدوية الأدرينالية"
  },
  "3rd-year/3rd-s1/pharmacology|8": {
    "e": "Cholinergic Drugs",
    "a": "الأدوية الكولينية"
  },
  "3rd-year/3rd-s1/pharmacology|9": {
    "e": "Autacoids",
    "a": "الأوتاكويدات"
  },
  "3rd-year/3rd-s1/preclinical|1": {
    "e": "Terminology of Dental Caries & Tooth Preparation",
    "a": "مصطلحات تسوس الأسنان وتحضير الأسنان"
  },
  "3rd-year/3rd-s1/preclinical|10": {
    "e": "Pulp Protection & Dental Cements",
    "a": "حماية اللب والأسمنت السني"
  },
  "3rd-year/3rd-s1/preclinical|11": {
    "e": "Class III Cavity Preparation",
    "a": "تحضير تجاويف الفئة الثالثة"
  },
  "3rd-year/3rd-s1/preclinical|12": {
    "e": "Class IV Tooth Preparation and Restoration",
    "a": "تحضير وترميم الفئة الرابعة للأسنان"
  },
  "3rd-year/3rd-s1/preclinical|13": {
    "e": "Class II Cavity Preparation",
    "a": "تحضير تجويف الصنف الثاني"
  },
  "3rd-year/3rd-s1/preclinical|14": {
    "e": "Dental Matrices and Wedges",
    "a": "مصفوفات وأسافين الأسنان"
  },
  "3rd-year/3rd-s1/preclinical|15": {
    "e": "Class II Composite Restoration & Light Curing Units",
    "a": "حشوة الكومبوزيت للفئة الثانية وأجهزة التصليب الضوئي"
  },
  "3rd-year/3rd-s1/preclinical|16": {
    "e": "Class V Cavity Preparation & Restoration",
    "a": "تحضير وترميم التجاويف من الفئة الخامسة"
  },
  "3rd-year/3rd-s1/preclinical|17": {
    "e": "Isolation of Operating Field (Rubber Dam)",
    "a": "عزل حقل العمل (الحاجز المطاطي)"
  },
  "3rd-year/3rd-s1/preclinical|18": {
    "e": "Minimal Intervention Dentistry (MID)",
    "a": "طب الأسنان بأقل تدخل (MID)"
  },
  "3rd-year/3rd-s1/preclinical|19": {
    "e": "Technical Considerations in Dental Amalgam",
    "a": "الاعتبارات الفنية في الأملغم السني"
  },
  "3rd-year/3rd-s1/preclinical|2": {
    "e": "Hand Instruments in Operative Dentistry",
    "a": "الأدوات اليدوية في طب الأسنان الترميمي"
  },
  "3rd-year/3rd-s1/preclinical|20": {
    "e": "Finishing and Polishing of Restorations",
    "a": "إنهاء وتلميع حشوات الأسنان"
  },
  "3rd-year/3rd-s1/preclinical|3": {
    "e": "Rotary Cutting Instruments",
    "a": "أدوات القطع الدوارة"
  },
  "3rd-year/3rd-s1/preclinical|4": {
    "e": "Fundamental Principles of Tooth Preparation",
    "a": "المبادئ الأساسية لتحضير الأسنان"
  },
  "3rd-year/3rd-s1/preclinical|5": {
    "e": "Composite Restorations",
    "a": "حشوات الكومبوزيت"
  },
  "3rd-year/3rd-s1/preclinical|6": {
    "e": "Dental Composite Restorations",
    "a": "ترميمات الكمبوزيت السنية"
  },
  "3rd-year/3rd-s1/preclinical|7": {
    "e": "Ergonomics in Dentistry",
    "a": "هندسة بيئة العمل في طب الأسنان"
  },
  "3rd-year/3rd-s1/preclinical|8": {
    "e": "Class I Tooth Preparation",
    "a": "تحضير الأسنان من الصنف الأول"
  },
  "3rd-year/3rd-s1/preclinical|9": {
    "e": "Dental Cements (ZOE & Zn Phosphate)",
    "a": "الأسمنت السني (ZOE وفوسفات الزنك)"
  },
  "3rd-year/3rd-s1/radiology|1-2": {
    "e": "Radiation Physics",
    "a": "فيزياء الإشعاع"
  },
  "3rd-year/3rd-s1/radiology|10": {
    "e": "Faulty Radiographs & Image Quality",
    "a": "عيوب الصور الشعاعية وجودة الصورة"
  },
  "3rd-year/3rd-s1/radiology|11": {
    "e": "Principles of Prescribing Diagnostic Imaging",
    "a": "مبادئ وصف التصوير التشخيصي"
  },
  "3rd-year/3rd-s1/radiology|3": {
    "e": "Radiation Biology",
    "a": "علم الأحياء الإشعاعي"
  },
  "3rd-year/3rd-s1/radiology|4": {
    "e": "Radiation Safety & Protection",
    "a": "السلامة والحماية من الإشعاع"
  },
  "3rd-year/3rd-s1/radiology|5": {
    "e": "Intra-oral Radiography & Object Localization",
    "a": "التصوير الشعاعي داخل الفم وتحديد مواقع الأجسام"
  },
  "3rd-year/3rd-s1/radiology|6": {
    "e": "Extra-oral Radiographic Techniques",
    "a": "تقنيات التصوير الإشعاعي خارج الفم"
  },
  "3rd-year/3rd-s1/radiology|7": {
    "e": "Advanced Imaging Modalities in Maxillofacial Radiology",
    "a": "تقنيات التصوير المتقدمة في أشعة الوجه والفكين"
  },
  "3rd-year/3rd-s1/radiology|8": {
    "e": "Image Receptors & Processing",
    "a": "مستقبلات الصور والمعالجة الإشعاعية"
  },
  "3rd-year/3rd-s1/radiology|9": {
    "e": "Principles & Faults of Panoramic Radiography (OPG)",
    "a": "مبادئ وعيوب التصوير البانورامي (OPG)"
  },
  "3rd-year/3rd-s2/bsd|1": {
    "e": "Acute Rheumatic Fever & Rheumatic Heart Disease",
    "a": "الحمى الروماتيزمية الحادة وأمراض القلب الروماتيزمية"
  },
  "3rd-year/3rd-s2/bsd|10": {
    "e": "Oral Manifestations of Thyroid Disorders",
    "a": "المظاهر الفموية لاضطرابات الغدة الدرقية"
  },
  "3rd-year/3rd-s2/bsd|11": {
    "e": "Jaundice, Viral Hepatitis & Sickle Cell Disease in Dentistry",
    "a": "اليرقان، التهاب الكبد الفيروسي ومرض فقر الدم المنجلي في طب الأسنان"
  },
  "3rd-year/3rd-s2/bsd|12": {
    "e": "Neurological Emergencies - Stroke & Epilepsy",
    "a": "الطوارئ العصبية - السكتة الدماغية والصرع"
  },
  "3rd-year/3rd-s2/bsd|13": {
    "e": "Respiratory Diseases & Dental Management",
    "a": "الأمراض التنفسية والتدبير السني"
  },
  "3rd-year/3rd-s2/bsd|14": {
    "e": "Dental Consideration of Psychiatric Disorders",
    "a": "الاعتبارات السنية للاضطرابات النفسية"
  },
  "3rd-year/3rd-s2/bsd|2": {
    "e": "Infective Endocarditis (IE)",
    "a": "التهاب الشغاف العدوائي"
  },
  "3rd-year/3rd-s2/bsd|3": {
    "e": "Cardiovascular Emergencies in Dental Practice",
    "a": "حالات الطوارئ للقلب والأوعية الدموية في عيادة الأسنان"
  },
  "3rd-year/3rd-s2/bsd|4": {
    "e": "Dental Aspects of Anemia",
    "a": "الجوانب السنية لفقر الدم"
  },
  "3rd-year/3rd-s2/bsd|5": {
    "e": "Liver Cirrhosis & Dental Management",
    "a": "تليف الكبد والتدابير السنية"
  },
  "3rd-year/3rd-s2/bsd|6": {
    "e": "Bleeding Disorders & Dental Management",
    "a": "اضطرابات النزيف وإدارة طب الأسنان"
  },
  "3rd-year/3rd-s2/bsd|7": {
    "e": "Hepatitis in Dental Practice",
    "a": "التهاب الكبد في طب الأسنان"
  },
  "3rd-year/3rd-s2/bsd|8": {
    "e": "Diabetes Mellitus & Dental Considerations",
    "a": "مرض السكري واعتبارات الأسنان"
  },
  "3rd-year/3rd-s2/bsd|9": {
    "e": "Renal Failure & Dental Health",
    "a": "الفشل الكلوي وصحة الأسنان"
  },
  "3rd-year/3rd-s2/elective|1": {
    "e": "Health Informatics Overview",
    "a": "نظرة عامة على المعلوماتية الصحية"
  },
  "3rd-year/3rd-s2/elective|2": {
    "e": "Patient Informatics",
    "a": "المعلوماتية الخاصة بالمريض"
  },
  "3rd-year/3rd-s2/elective|3": {
    "e": "Electronic Health Records (EHR)",
    "a": "السجلات الصحية الإلكترونية"
  },
  "3rd-year/3rd-s2/elective|4": {
    "e": "Telemedicine & Teledentistry",
    "a": "التطبيب عن بعد وطب الأسنان عن بعد"
  },
  "3rd-year/3rd-s2/elective|5": {
    "e": "Mobile Technology in Healthcare",
    "a": "تكنولوجيا الهاتف المحمول في الرعاية الصحية"
  },
  "3rd-year/3rd-s2/elective|6": {
    "e": "Patient Safety and Technology",
    "a": "سلامة المرضى والتكنولوجيا"
  },
  "3rd-year/3rd-s2/elective|7": {
    "e": "Bioinformatics & Public Health Informatics",
    "a": "المعلوماتية الحيوية ومعلوماتية الصحة العامة"
  },
  "3rd-year/3rd-s2/elective|8": {
    "e": "Evidence-Based Dentistry (EBD)",
    "a": "طب الأسنان القائم على البراهين"
  },
  "3rd-year/3rd-s2/elective|9": {
    "e": "Online Medical & Dental Resources",
    "a": "المصادر الطبية وطب الأسنان عبر الإنترنت"
  },
  "3rd-year/3rd-s2/la|1": {
    "e": "The Trigeminal Nerve (Course & Branches)",
    "a": "العصب ثلاثي التوائم (مساره وفروعه)"
  },
  "3rd-year/3rd-s2/la|10": {
    "e": "Local Complications of Local Anesthesia",
    "a": "المضاعفات الموضعية للتخدير الموضعي"
  },
  "3rd-year/3rd-s2/la|11": {
    "e": "Local Anesthetic Complications & Toxicity",
    "a": "مضاعفات التخدير الموضعي والسمية"
  },
  "3rd-year/3rd-s2/la|2": {
    "e": "Neurophysiology & Pain Pathways in Local Anesthesia",
    "a": "الفسيولوجيا العصبية ومسارات الألم في التخدير الموضعي"
  },
  "3rd-year/3rd-s2/la|3": {
    "e": "Local Anesthesia - Mode of Action & Kinetics",
    "a": "التخدير الموضعي - آلية العمل والحركية الدوائية"
  },
  "3rd-year/3rd-s2/la|4": {
    "e": "Pharmacology of Local Anesthetics",
    "a": "علم أدوية التخدير الموضعي"
  },
  "3rd-year/3rd-s2/la|5": {
    "e": "Vasoconstrictors in Local Anesthesia",
    "a": "مقبضات الأوعية الدموية في التخدير الموضعي"
  },
  "3rd-year/3rd-s2/la|6": {
    "e": "Armamentarium & Injection Techniques",
    "a": "الأدوات وتقنيات الحقن"
  },
  "3rd-year/3rd-s2/la|7": {
    "e": "Techniques of Maxillary Anesthesia",
    "a": "تقنيات التخدير في الفك العلوي"
  },
  "3rd-year/3rd-s2/la|8": {
    "e": "Mandibular Anesthesia",
    "a": "تخدير الفك السفلي"
  },
  "3rd-year/3rd-s2/la|9": {
    "e": "Supplementary Injection Techniques",
    "a": "تقنيات الحقن التكميلية"
  },
  "3rd-year/3rd-s2/ocd|1": {
    "e": "Developmental Diseases of Oral & Para-Oral Structures",
    "a": "الأمراض التطورية لتراكيب الفم وما حولها"
  },
  "3rd-year/3rd-s2/ocd|10": {
    "e": "Microbiology & Pathogenesis of Periodontal Diseases",
    "a": "ميكروبيولوجيا وإمراضية أمراض اللثة"
  },
  "3rd-year/3rd-s2/ocd|2": {
    "e": "Developmental Disturbances of Teeth",
    "a": "الاضطرابات التطورية للأسنان"
  },
  "3rd-year/3rd-s2/ocd|3": {
    "e": "Infection Control in Dental Settings",
    "a": "مكافحة العدوى في عيادات طب الأسنان"
  },
  "3rd-year/3rd-s2/ocd|4": {
    "e": "Sterilization and Disinfection Principles",
    "a": "مبادئ التعقيم والتطهير"
  },
  "3rd-year/3rd-s2/ocd|5": {
    "e": "Diagnostic Skills - Case History Recording",
    "a": "مهارات التشخيص - تسجيل التاريخ المرضي"
  },
  "3rd-year/3rd-s2/ocd|6": {
    "e": "Intra-Oral Examination & Dental Charting",
    "a": "الفحص داخل الفم وتسجيل البيانات السنية"
  },
  "3rd-year/3rd-s2/ocd|7": {
    "e": "Dental Caries: Etiology, Zones & Management",
    "a": "تسوس الأسنان: المسببات، المناطق والإدارة"
  },
  "3rd-year/3rd-s2/ocd|8": {
    "e": "Clinical Classification of Pulpal and Periapical Diseases",
    "a": "التصنيف السريري لأمراض اللب والأنسجة المحيطة بالذروة"
  },
  "3rd-year/3rd-s2/psychology|1": {
    "e": "Behavioral Dentistry Introduction",
    "a": "مقدمة في طب الأسنان السلوكي"
  },
  "3rd-year/3rd-s2/psychology|10": {
    "e": "Management of Patients with Special Needs",
    "a": "إدارة المرضى ذوي الاحتياجات الخاصة"
  },
  "3rd-year/3rd-s2/psychology|2": {
    "e": "Basic Communication Skills in Healthcare",
    "a": "مهارات التواصل الأساسية في الرعاية الصحية"
  },
  "3rd-year/3rd-s2/psychology|3": {
    "e": "Psychodynamic Understanding of Dentist-Patient Interaction",
    "a": "الفهم الديناميكي النفسي لتفاعل طبيب الأسنان والمريض"
  },
  "3rd-year/3rd-s2/psychology|4": {
    "e": "Motivational Interviewing (MI)",
    "a": "المقابلة التحفيزية (MI)"
  },
  "3rd-year/3rd-s2/psychology|5": {
    "e": "Management of Pain & Discomfort",
    "a": "إدارة الألم والانزعاج"
  },
  "3rd-year/3rd-s2/psychology|6": {
    "e": "Behavior Modification & Compliance",
    "a": "تعديل السلوك والامتثال"
  },
  "3rd-year/3rd-s2/psychology|7": {
    "e": "Interpersonal Conflict in Healthcare",
    "a": "الصراع بين الأشخاص في بيئة الرعاية الصحية"
  },
  "3rd-year/3rd-s2/psychology|8": {
    "e": "Management of Fear & Stress",
    "a": "إدارة الخوف والضغط النفسي في طب الأسنان"
  },
  "3rd-year/3rd-s2/psychology|9": {
    "e": "Management of Geriatric Patients",
    "a": "إدارة مرضى الشيخوخة"
  },
  "3rd-year/3rd-s2/ocd|9": {
    "e": "Regressive Alterations & Resorption of Teeth",
    "a": "التغيّرات الارتدادية وامتصاص الأسنان"
  },
  "3rd-year/3rd-s2/ocd|11": {
    "e": "Gingivitis Stages & the Periodontal Pocket",
    "a": "مراحل التهاب اللثة والجيب اللثوي"
  },
  "3rd-year/3rd-s2/ocd|12": {
    "e": "Diagnosis of Gingival & Periodontal Diseases",
    "a": "تشخيص أمراض اللثة والأنسجة الداعمة"
  },
  "3rd-year/3rd-s2/ocd|13": {
    "e": "Pigmented Lesions of Oral Mucosa",
    "a": "الآفات المصطبغة للغشاء المخاطي الفموي"
  },
  "3rd-year/3rd-s2/ocd|14": {
    "e": "Malignant Melanoma",
    "a": "الميلانوما الخبيثة"
  },
  "3rd-year/3rd-s2/ocd|15": {
    "e": "Non-Odontogenic Tumors of the Oral Cavity",
    "a": "الأورام غير السنية المنشأ في التجويف الفموي"
  },
  "3rd-year/3rd-s2/ocd|16": {
    "e": "Mucocutaneous Diseases",
    "a": "الأمراض المخاطية الجلدية"
  },
  "3rd-year/3rd-s2/ocd|17": {
    "e": "Vesiculobullous & Ulcerative Lesions",
    "a": "الآفات الحويصلية الفقاعية والتقرحية"
  },
  "3rd-year/3rd-s2/ocd|18": {
    "e": "White Lesions of the Oral Cavity",
    "a": "الآفات البيضاء في التجويف الفموي"
  },
  "3rd-year/3rd-s2/ocd|19": {
    "e": "Clinical & Radiographic Findings of Periodontal Disease",
    "a": "العلامات السريرية والشعاعية لأمراض اللثة"
  },
  "3rd-year/3rd-s2/ocd|20": {
    "e": "Periodontal Health, Gingivitis & Periodontitis",
    "a": "صحة اللثة والتهاب اللثة والأنسجة الداعمة"
  },
  "4th-year/4th-s1/periodontics|extra|1": {
    "e": "Gingival Enlargement & Recession",
    "a": "التضخّم اللثوي والانحسار اللثوي",
    "l": { "e": "Flipped Class 1", "a": "الصف المقلوب 1" }
  },
  "4th-year/4th-s1/periodontics|extra|2": {
    "e": "Cases, Classification, Hygiene & Diabetes",
    "a": "حالات وتصنيف ونظافة وسكّري",
    "l": { "e": "CBL 1", "a": "التعلّم بالحالات 1" }
  },
  "4th-year/4th-s1/periodontics|extra|3": {
    "e": "History, What to Write, Diagnosis & Instruments",
    "a": "القصّة وما تكتبه والتشخيص والأدوات",
    "l": { "e": "CT Exam Prep", "a": "التحضير لامتحان CT" }
  },
  "4th-year/4th-s1/research|extra|1": {
    "e": "SPSS — Which Test & the Menu Sequence",
    "a": "SPSS — أيّ اختبار وتسلسل القوائم",
    "l": { "e": "SPSS Practical", "a": "عمليّ SPSS" }
  },
  "4th-year/4th-s1/diagnosis|extra|1": {
    "e": "Case Sheet Guide — every field, pp. 16–24",
    "a": "دليل استمارة الحالة — كلّ حقل، ص 16–24",
    "l": { "e": "DTPP", "a": "DTPP" }
  },
  "4th-year/4th-s1/periodontics|flipped-1a-gingival-enlargement": {
    "e": "Flipped 1a — Gingival Enlargement",
    "a": "الصف المقلوب 1أ — التضخّم اللثوي"
  },
  "4th-year/4th-s1/periodontics|flipped-1b-gingival-recession": {
    "e": "Flipped 1b — Gingival Recession",
    "a": "الصف المقلوب 1ب — الانحسار اللثوي"
  },
  "4th-year/4th-s1/periodontics|cbl-1a-periodontitis": {
    "e": "CBL 1a — Periodontitis Cases",
    "a": "التعلّم بالحالات 1أ — حالات التهاب الدواعم"
  },
  "4th-year/4th-s1/periodontics|cbl-1b-brushing-flossing": {
    "e": "CBL 1b — Brushing & Flossing",
    "a": "التعلّم بالحالات 1ب — التفريش والخيط"
  },
  "4th-year/4th-s1/periodontics|cbl-1c-diabetes-mellitus": {
    "e": "CBL 1c — Diabetes Mellitus",
    "a": "التعلّم بالحالات 1ج — الداء السكّري"
  },
  "4th-year/4th-s1/periodontics|cbl-1d-mouthrinses": {
    "e": "CBL 1d — Mouthrinses",
    "a": "التعلّم بالحالات 1د — الغسولات الفموية"
  },
};
