/**
 * Wolkite Digital Hub — Animal Anatomy 3D Explorer
 * Separate Educational Content Database (Part 6)
 *
 * Expandable by:
 *   - species (e.g., cattle, sheep, goat, poultry)
 *   - languages ('en', 'am')
 *   - anatomical systems / topics
 */
export const LEARNING_CONTENT = {
  languages: [
    { code: 'en', label: 'English' },
    { code: 'am', label: 'English + አማርኛ' }
  ],

  species: {
    cattle: {
      external: {
        title: 'External Anatomy & Surface Topography',
        titleAm: 'ውጫዊ አናቶሚ እና የሰውነት ክፍሎች አቀማመጥ',
        detailedExplanation: 'External anatomy establishes the directional landmarks (cranial, caudal, dorsal, ventral, medial, lateral) and surface regions used during clinical examination, livestock judging, body condition scoring (BCS), and surgical site selection in Bos taurus.',
        detailedExplanationAm: 'ውጫዊ አናቶሚ የእንስሳውን አቅጣጫዎች (ወደ ጭንቅላት፣ ወደ ጅራት፣ ወደ ጀርባ፣ ወደ ሆድ) እና ለክሊኒካዊ ምርመራ፣ ለሰውነት ሁኔታ ግምገማ (BCS) እና ለቀዶ ጥገና መግቢያ የሚያገለግሉ ውጫዊ ምልክቶችን ያስተምራል።',
        terminology: [
          { term: 'Planum nasolabiale', def: 'Moist, hairless muzzle plate of cattle bearing unique ridge patterns.' },
          { term: 'Regio interscapularis (Withers)', def: 'Dorsal ridge over T2–T6 used for measuring standing height.' },
          { term: 'Fossa paralumbalis', def: 'Triangular hollow in the left flank overlying the dorsal sac of the rumen.' },
          { term: 'Regio presternalis (Brisket)', def: 'Ventral cranial thoracic prominence inspected for cardiac edema.' }
        ],
        mainFunctions: [
          'Provides standardized anatomical reference planes for clinical and production records.',
          'Enables non-invasive diagnosis of ruminal bloat, heart failure edema, and lameness.',
          'Guides safe intramuscular injection and venipuncture sites (neck triangle, jugular, coccygeal vein).'
        ],
        relationships: 'The left paralumbar fossa lies directly over the dorsal rumen; the brisket lies ventral to the cranial sternum and pericardium; the neck surrounds the esophagus, trachea, and jugular veins.',
        physiologicalImportance: 'Surface landmarks allow Animal Science students and veterinarians to assess internal physiological status (rumen motility, hydration, circulation, energy reserves) rapidly without invasive instruments.',
        examPoints: [
          'Left paralumbar fossa is the primary site for auscultating ruminal contractions (1–3 per 2 min) and relieving bloat.',
          'Brisket edema is a classic sign of right-sided heart failure (high-altitude brisket disease).',
          'IM injections in beef/dairy cattle should be placed in the neck triangle, never in the high-value hindquarter.'
        ],
        examPointsAm: [
          'የግራ ጎን ጉድጓድ (Left paralumbar fossa) የRumen እንቅስቃሴን ለመስማት እና የሆድ መነፋትን (bloat) ለማከም ዋናው ቦታ ነው።',
          'የደረት (Brisket) እብጠት የቀኝ ልብ ድካም ምልክት ነው።'
        ]
      },

      integumentary: {
        title: 'Integumentary System (Skin, Horns, Claws & Udder)',
        titleAm: 'የቆዳ እና ተያያዥ አካላት ሥርዓት (ቆዳ፣ ቀንድ፣ ሸኮና እና ጡት)',
        detailedExplanation: 'The bovine integumentary system consists of the skin (epidermis, dermis, hypodermis) and its specialized epidermal derivatives: hair coat, true permanent horns, paired keratinized claws (hooves), and the mammary gland (udder), which is a modified cutaneous exocrine gland.',
        detailedExplanationAm: 'የከብት የቆዳ ሥርዓት ቆዳን፣ ፀጉርን፣ ቋሚ ቀንዶችን፣ የተሰነጠቁ ሸኮናዎችን (hooves) እና የተሻሻለ የቆዳ ዕጢ የሆነውን ጡት (udder) ያካትታል።',
        terminology: [
          { term: 'Cornu (True Horn)', def: 'Permanent keratin sheath over a pneumatized bony cornual process of the frontal bone.' },
          { term: 'Ungula (Claw)', def: 'Keratinized hoof capsule enclosing the distal phalanx (P3) on digits III and IV.' },
          { term: 'Uber (Udder)', def: 'Four anatomically independent mammary quarters suspended by the median suspensory ligament.' }
        ],
        mainFunctions: [
          'Mechanical, microbial, and UV barrier protection.',
          'Thermoregulation via sweat glands, hair coat, and vascular skin folds (dewlap).',
          'Locomotor weight bearing (claws) and milk synthesis/secretion (mammary gland).'
        ],
        relationships: 'The horn core communicates directly with the frontal sinus in adult cattle; the udder sits in the inguinal region receiving massive arterial supply via the external pudendal artery.',
        physiologicalImportance: 'In dairy cattle, mammary blood flow (~400–500 L blood per 1 L milk) and claw soundness directly govern milk yield and herd longevity. In tropical regions like Ethiopia, skin thickness and sweat gland density determine heat tolerance.',
        examPoints: [
          'Each of the 4 udder quarters has an independent duct system—mastitis does not drain internally between quarters.',
          '400–500 liters of blood must perfuse the udder to synthesize 1 liter of milk.',
          'Disbudding calves early prevents opening the frontal sinus, which happens when dehorning adult cattle.'
        ],
        examPointsAm: [
          '1 ሊትር ወተት ለማምረት ከ400 እስከ 500 ሊትር ደም በጡቱ ውስጥ መዘዋወር አለበት።',
          'አራቱ የጡት ክፍሎች (quarters) እርስ በርስ የማይገናኙ ራሳቸውን የቻሉ ቱቦዎች አሏቸው።'
        ]
      },

      skeletal: {
        title: 'Skeletal System (Axial & Appendicular)',
        titleAm: 'የአጥንት ሥርዓት (Skeletal System)',
        detailedExplanation: 'The bovine skeleton provides a rigid architectural framework for body weight, visceral protection, mineral storage (Ca, P), and hematopoiesis. Cattle are even-toed ungulates (Artiodactyla) with fused metacarpals/metatarsals (III+IV) forming the cannon bone and no clavicle.',
        detailedExplanationAm: 'የከብት የአጥንት ሥርዓት የሰውነት ክብደትን ይሸከማል፣ ውስጣዊ አካላትን ይጠብቃል፣ እንዲሁም የካልሲየም እና ፎስፎረስ ማከማቻ ነው። ከብቶች የትከሻ አጥንት (clavicle) የላቸውም።',
        terminology: [
          { term: 'Vertebral Formula', def: 'C7, T13, L6, S5 (fused sacrum), Cd18–20.' },
          { term: 'Dental Formula (Permanent)', def: '2 × (I 0/4, C 0/0, P 3/3, M 3/3) = 32 teeth.' },
          { term: 'Synsarcosis', def: 'Muscular attachment of the thoracic limb to the trunk (no bony clavicle).' },
          { term: 'Cannon Bone', def: 'Large weight-bearing bone formed by fusion of metacarpals/metatarsals III and IV.' }
        ],
        mainFunctions: [
          'Structural support (~60% of standing weight carried by thoracic limbs).',
          'Protection of CNS (skull, vertebral canal) and cardiopulmonary organs (13 pairs of ribs).',
          'Dynamic reservoir for calcium and phosphorus—critical during onset of lactation.'
        ],
        relationships: 'The 13 pairs of ribs enclose the heart and lungs; the pelvic girdle forms the bony birth canal directly surrounding the uterus, bladder, and rectum.',
        physiologicalImportance: 'Sudden calcium demand at calving mobilizes skeletal calcium; failure of rapid bone calcium mobilization causes hypocalcemia (milk fever / parturient paresis).',
        examPoints: [
          'Memorize the bovine vertebral formula: C7 – T13 – L6 – S5 – Cd18–20.',
          'Cattle have 13 pairs of ribs (8 sternal, 5 asternal) and 32 permanent teeth with NO upper incisors.',
          'Pelvic inlet area in heifers strongly predicts calving ease (dystocia risk).'
        ],
        examPointsAm: [
          'የከብት የአከርካሪ አጥንት ቀመር፦ C7 – T13 – L6 – S5 – Cd18–20።',
          'ከብቶች 13 ጥንድ የጎድን አጥንቶች እና 32 ቋሚ ጥርሶች አሏቸው (የላይኛው የፊት ጥርስ የላቸውም)።'
        ]
      },

      muscular: {
        title: 'Muscular System (Skeletal Locomotion & Posture)',
        titleAm: 'የጡንቻ ሥርዓት (Muscular System)',
        detailedExplanation: 'Skeletal muscles convert chemical energy (ATP) into mechanical tensile force via actin–myosin sliding filament contraction. In cattle, major muscle groups include the epaxial loin muscles (M. longissimus dorsi), propulsive hindquarter gluteals, thoracic sling (M. serratus ventralis), and elastic-reinforced abdominal wall.',
        detailedExplanationAm: 'የአጥንት ጡንቻዎች በATP ኃይል በመኮማተር እንቅስቃሴን እና አቋምን ይፈጥራሉ። በከብት ውስጥ የጀርባ ጡንቻዎች (ribeye) እና የኋላ እግር ጡንቻዎች ለስጋ ምርትም ከፍተኛ ዋጋ አላቸው።',
        terminology: [
          { term: 'M. serratus ventralis', def: 'Primary weight-bearing muscular sling suspending the thorax between the scapulae.' },
          { term: 'Tunica flava abdominis', def: 'Yellow elastic connective sheet reinforcing the abdominal muscles under the heavy rumen.' },
          { term: 'M. longissimus dorsi', def: 'Primary epaxial spinal extensor forming the beef ribeye/striploin.' }
        ],
        mainFunctions: [
          'Locomotion, rising from recumbency, and standing posture.',
          'Visceral support for the heavy compound stomach and gravid uterus.',
          'Primary source of edible lean meat (carcass yield) in beef production.'
        ],
        relationships: 'Muscles span synovial joints via tendons so contraction pivots skeletal levers; abdominal muscles wrap directly outside the rumen, omasum, and abomasum.',
        physiologicalImportance: 'ATP is required both for myosin head power stroke (contraction) and detachment (relaxation); depletion of ATP postmortem produces rigor mortis, a central concept in meat science.',
        examPoints: [
          'Muscles can ONLY pull (shorten); opposing antagonistic pairs reverse joint motion.',
          'Tunica flava abdominis is a specialized elastic sling supporting the massive bovine rumen.',
          'Cross-sectional area of M. longissimus dorsi at the 12th–13th rib is the standard beef ribeye measurement.'
        ],
        examPointsAm: [
          'ጡንቻዎች መሳብ (መኮማተር) እንጂ መግፋት አይችሉም።',
          'Tunica flava abdominis የከብቱን ከባድ Rumen እና እርጉዝ ማህፀን የሚደግፍ ተለጣጭ ሽፋን ነው።'
        ]
      },

      digestive: {
        title: 'Digestive System (Polygastric Ruminant)',
        titleAm: 'የምግብ መፍጫ ሥርዓት (የአመንዣኪ እንስሳት)',
        detailedExplanation: 'Cattle are foregut-fermenting polygastric ruminants equipped with a four-compartment stomach: Rumen, Reticulum, Omasum (aglandular forestomachs), and Abomasum (the only true glandular stomach). Symbiotic microbes in the reticulorumen ferment structural plant cellulose into Volatile Fatty Acids (VFAs) and synthesize high-quality microbial protein.',
        detailedExplanationAm: 'ከብቶች አራት ክፍል ያለው ጨጓራ (Rumen, Reticulum, Omasum እና Abomasum) ያላቸው አመንዣኪ እንስሳት ናቸው። በRumen ውስጥ ያሉ ረቂቅ ተሕዋስያን ሳርና ገለባን ወደ ኃይል (VFAs) እና ፕሮቲን ይቀይራሉ።',
        terminology: [
          { term: 'Rumen (Paunch)', def: '100–150 L left-sided anaerobic fermentation vat lined with absorptive papillae.' },
          { term: 'Reticulum (Honeycomb)', def: 'Most cranial compartment driving regurgitation and trapping heavy foreign objects.' },
          { term: 'Omasum (Manyplies)', def: 'Right-sided laminated sphere absorbing 60–70% of water and bicarbonate.' },
          { term: 'Abomasum', def: 'True glandular stomach secreting HCl (pH 2–3) and pepsinogen.' },
          { term: 'Ansa spiralis', def: 'Flat spiral coil of the bovine ascending colon.' }
        ],
        mainFunctions: [
          'Prehension (tongue), rumination (re-chewing cud), and alkaline salivary buffering (100–180 L/day).',
          'Microbial fermentation of cellulose into acetate, propionate, and butyrate (VFAs).',
          'Enzymatic digestion of microbial protein in the abomasum and absorption across the small intestine.',
          'Hepatic gluconeogenesis converting ruminal propionate into blood glucose.'
        ],
        relationships: 'The rumen dominates the left abdominal cavity (+Z), pushing the omasum, abomasum, liver, intestines, and left kidney toward the right side (-Z). Only the diaphragm separates the reticulum from the heart.',
        physiologicalImportance: 'Enables cattle to thrive on human-inedible fibrous forages and crop residues. Ruminal VFAs supply ~70% of energy, while digested rumen microbes provide 50–80% of essential amino acids.',
        examPoints: [
          'Distinguish the 4 compartments: Rumen (fermentation), Reticulum (regurgitation/sorting), Omasum (water/bicarbonate absorption), Abomasum (true acid/enzyme stomach).',
          'Hardware Disease occurs when sharp metal in the reticulum pierces the diaphragm into the pericardium.',
          'Cattle rely on liver gluconeogenesis from PROPIONATE because rumen microbes ferment dietary glucose.',
          'Left Displaced Abomasum (LDA) is a common postpartum disorder in high-producing dairy cows.'
        ],
        examPointsAm: [
          'Abomasum ብቻ ነው እውነተኛው የአሲድና ኢንዛይም ጨጓራ (true glandular stomach)።',
          'Hardware Disease የሚፈጠረው በReticulum ውስጥ የገባ ሽቦ/ሚስማር Diaphragm ን ሰንጥቆ ወደ ልብ ሲገባ ነው።',
          'ከብቶች የደም ግሉኮስ የሚያገኙት ጉበት (Liver) ከPropionate ስለሚያመርት ነው።'
        ]
      },

      respiratory: {
        title: 'Respiratory System (Ventilation & Gas Exchange)',
        titleAm: 'የመተንፈሻ ሥርዓት (Respiratory System)',
        detailedExplanation: 'The bovine respiratory system conducts air via the nasal cavity, pharynx, larynx, trachea (which gives off a unique right tracheal bronchus), and bronchi into heavily lobulated lungs. Ventilation is driven by caudal flattening of the muscular diaphragm and outward rib rotation.',
        detailedExplanationAm: 'የከብት መተንፈሻ ሥርዓት አየርን በTrachea በኩል ወደ ሳንባዎች ያደርሳል። መተንፈስ (inhalation) በዋናነት በDiaphragm መኮማተር እና ወደ ኋላ መዘርጋት ይከናወናል።',
        terminology: [
          { term: 'Bronchus trachealis', def: 'Unique airway branching directly from the trachea to the right cranial lung lobe.' },
          { term: 'Interlobular Septa', def: 'Thick connective tissue walls dividing bovine lungs into distinct lobules.' },
          { term: 'Diaphragma', def: 'Dome-shaped musculotendinous sheet (phrenic nerve) driving active inhalation.' }
        ],
        mainFunctions: [
          'Alveolar uptake of O2 and elimination of metabolic CO2.',
          'Acid-base pH regulation via respiratory ventilation rate.',
          'Evaporative heat dissipation during thermal stress.'
        ],
        relationships: 'Lungs fill the thoracic cavity lateral to the heart; the diaphragm separates the caudal lung border and pericardium from the reticulum and liver.',
        physiologicalImportance: 'Cattle have a relatively small lung volume relative to metabolic body weight and minimal collateral ventilation between lobules, making respiratory health (preventing BRD) vital in feedlots and dairy barns.',
        examPoints: [
          'Normal resting adult cattle respiratory rate: 26–50 breaths/minute.',
          'Thick interlobular septa prevent collateral ventilation, increasing vulnerability to pneumonia hypoxia.',
          'Inhalation is ACTIVE (diaphragm flattens caudally); quiet exhalation is largely PASSIVE elastic recoil.'
        ],
        examPointsAm: [
          'የአዋቂ ከብት መደበኛ የአተነፋፈስ ፍጥነት በደቂቃ ከ26–50 ጊዜ ነው።',
          'አየር ወደ ውስጥ መሳብ (Inhalation) ንቁ የDiaphragm መኮማተር ሲሆን ማስወጣት (Exhalation) በሳንባ የመመለስ ባህሪ ይከናወናል።'
        ]
      },

      circulatory: {
        title: 'Circulatory System (Double Circulation & Perfusion)',
        titleAm: 'የደም ዝውውር ሥርዓት (Circulatory System)',
        detailedExplanation: 'Cattle possess a closed, four-chambered double circulatory system consisting of a low-pressure pulmonary circuit (right ventricle → lungs → left atrium) and a high-pressure systemic circuit (left ventricle → aorta → organs → venae cavae → right atrium).',
        detailedExplanationAm: 'ከብቶች ባለአራት ክፍል ልብ ያለው ዝግ የደም ዝውውር ሥርዓት አላቸው። የቀኝ ልብ ኦክስጅን አልባ ደምን ወደ ሳንባ ሲልክ፣ የግራ ልብ ኦክስጅን የበለጸገ ደምን በAorta በኩል ወደ ሙሉ ሰውነት ይረጫል።',
        terminology: [
          { term: 'Ossa cordis', def: 'Two small cardiac bones embedded in the fibrous skeleton of the bovine heart.' },
          { term: 'Hepatic Portal Vein', def: 'Vessel carrying VFA- and nutrient-rich venous blood from GI tract directly to the liver.' },
          { term: 'Systole / Diastole', def: 'Ventricular contraction (ejection) and relaxation (filling) phases.' }
        ],
        mainFunctions: [
          'Continuous transport of O2, absorbed VFAs, amino acids, hormones, and immune cells.',
          'Removal of CO2 to the lungs and nitrogenous wastes (urea) to the kidneys.',
          'Massive mammary perfusion supporting milk synthesis in lactating cows.'
        ],
        relationships: 'The heart sits obliquely in the ventral thorax (3rd–6th intercostal space, slightly left), directly cranial to the diaphragm and reticulum.',
        physiologicalImportance: 'Cardiac output scales dramatically with milk yield; venous routing through the hepatic portal vein guarantees that ruminal propionate and toxic ammonia are processed by the liver first.',
        examPoints: [
          'Normal resting adult cattle heart rate: 48–84 beats/minute.',
          'Two ossa cordis in the fibrous ring are a classic anatomical hallmark of cattle.',
          'Pulmonary arteries carry DEOXYGENATED blood; pulmonary veins carry OXYGENATED blood.'
        ],
        examPointsAm: [
          'የአዋቂ ከብት መደበኛ የልብ ምት በደቂቃ ከ48–84 ነው።',
          'የከብት ልብ በውስጡ ሁለት ትናንሽ የልብ አጥንቶች (Ossa cordis) አሉት።'
        ]
      },

      nervous: {
        title: 'Nervous System (CNS, PNS & Autonomic Control)',
        titleAm: 'የነርቭ ሥርዓት (Nervous System)',
        detailedExplanation: 'The bovine nervous system integrates sensory information and coordinates somatic locomotion and autonomic visceral function through the Central Nervous System (brain and spinal cord) and Peripheral Nervous System (12 cranial nerves and paired spinal nerves).',
        detailedExplanationAm: 'የነርቭ ሥርዓት በአንጎል (Brain)፣ በአከርካሪ ገመድ (Spinal Cord) እና በተጓዳኝ ነርቮች አማካኝነት ስሜትን በመቀበል የሰውነት እንቅስቃሴን እና እንደ Rumen መኮማተር ያሉ ራስ-ሰር ተግባራትን ይቆጣጠራል።',
        terminology: [
          { term: 'Afferent (Sensory) Fibers', def: 'Peripheral nerves carrying impulses TOWARD the spinal cord and brain.' },
          { term: 'Efferent (Motor) Fibers', def: 'Nerves carrying commands EXITING the CNS to muscles or viscera.' },
          { term: 'Vagus Nerve (CN X)', def: 'Major parasympathetic nerve controlling reticuloruminal motility and eructation.' }
        ],
        mainFunctions: [
          'Rapid electrical signal transmission and reflex arc coordination.',
          'Medullary autonomic control of heart rate, respiration, and forestomach contractions.',
          'Neuroendocrine control of reproduction and lactation via the hypothalamus–pituitary axis.'
        ],
        relationships: 'The brain lies within the cranial cavity; the spinal cord runs through the vertebral canal to S1–S2; the vagus nerve travels through the neck and thorax to innervate all four stomach compartments.',
        physiologicalImportance: 'Without intact vagal innervation, reticuloruminal contractions cease (vagal indigestion), halting digestion and causing fatal bloat.',
        examPoints: [
          'Afferent = Arrives at CNS; Efferent = Exits CNS.',
          'Vagus nerve (CN X) is essential for reticuloruminal mixing, rumination, and eructation.',
          'Caudal epidural anesthesia is injected at the sacrococcygeal space for calving/obstetrics.'
        ],
        examPointsAm: [
          'Vagus nerve (CN X) የRumen እና Reticulum መኮማተርን የሚቆጣጠር ወሳኝ ነርቭ ነው፤ ቢጎዳ የምግብ መፈጨት ይቆማል።'
        ]
      },

      urinary: {
        title: 'Urinary System (Lobulated Kidneys & Urea Recycling)',
        titleAm: 'የሽንት ሥርዓት (Urinary System)',
        detailedExplanation: 'The bovine urinary system comprises two uniquely externally lobulated kidneys, paired ureters, a pelvic urinary bladder, and the urethra. Beyond waste excretion, bovine kidneys regulate water, electrolytes, blood pressure (RAAS), and conserve urea during low-protein feeding.',
        detailedExplanationAm: 'የከብት የሽንት ሥርዓት በውጫዊ ገጽታቸው እንደ ወይን ዘለላ የተከፋፈሉ (lobulated) ሁለት ኩላሊቶች፣ የሽንት ቱቦዎች (ureters) እና ፊኛ (bladder) ያካትታል።',
        terminology: [
          { term: 'Multipyramidal Lobulated Kidney', def: 'Bovine kidney displaying 15–25 visible external lobes and calyces without a true renal pelvis.' },
          { term: 'Glomerular Filtration', def: 'Pressure-driven filtration of plasma water and small solutes into Bowman\'s capsule.' },
          { term: 'Urea Recycling', def: 'Renal conservation of urea so it can return via blood and saliva to feed rumen microbes.' }
        ],
        mainFunctions: [
          'Filtration of nitrogenous wastes (urea) and excess electrolytes.',
          'Water and sodium homeostasis under ADH and aldosterone control.',
          'Nitrogen conservation (urea recycling) on low-protein tropical forages.'
        ],
        relationships: 'Both kidneys lie in the dorsal sublumbar region, but the full left-sided rumen pushes the pendulous left kidney across the midline toward the right side.',
        physiologicalImportance: 'Urea recycling allows cattle to survive on low-protein roughages by returning conserved nitrogen to rumen bacteria for microbial protein synthesis.',
        examPoints: [
          'Cattle are the only major domestic farm species with externally lobulated kidneys (15–25 lobes) and NO renal pelvis.',
          'The full rumen displaces the left kidney toward the RIGHT side.',
          'Adult cattle excrete 15–30 L of urine/day.'
        ],
        examPointsAm: [
          'የከብት ኩላሊቶች በውጪ የተከፋፈሉ (15–25 lobes) ናቸው፤ ግራ ኩላሊቱም በRumen ተገፍቶ ወደ ቀኝ በኩል ይጠጋል።'
        ]
      },

      female_reproductive: {
        title: 'Female Reproductive System (Cow)',
        titleAm: 'የሴት ከብት የመራቢያ ሥርዓት (ላም)',
        detailedExplanation: 'The cow possesses paired almond-shaped ovaries, convoluted oviducts, a bicornuate uterus lined with 70–120 endometrial caruncles, a thick fibrous cervix with 3–4 interlocking annular rings, and the vagina/vulva.',
        detailedExplanationAm: 'የላም የመራቢያ ሥርዓት ኦቫሪዎችን፣ ኦቪዳክትን፣ ባለሁለት ቀንድ ማህፀን (bicornuate uterus) እና 3–4 ጠንካራ ቀለበቶች ያሉትን የማህፀን በር (cervix) ያካትታል።',
        terminology: [
          { term: 'Uterus bicornis', def: 'Uterus with a short body and two coiled uterine horns.' },
          { term: 'Caruncles / Placentomes', def: '70–120 maternal endometrial projections uniting with fetal cotyledons.' },
          { term: 'Cervical Annular Rings', def: '3–4 rigid fibrous folds protecting the uterus from ascending infection.' }
        ],
        mainFunctions: [
          'Oogenesis, ovulation, and endocrine control of the 21-day estrous cycle.',
          'Fertilization (ampulla of oviduct), implantation, and ~283-day gestation.',
          'Parturition (calving) and initiation of lactation.'
        ],
        relationships: 'Located in the pelvic cavity immediately ventral to the rectum (enabling transrectal palpation and AI) and dorsal to the urinary bladder.',
        physiologicalImportance: 'Reproductive efficiency (calving interval ~12–13 months) is the primary driver of dairy and beef herd profitability.',
        examPoints: [
          'Average bovine estrous cycle = 21 days; gestation = ~283 days (9 months).',
          'Cows ovulate 10–14 hours AFTER the end of standing estrus (AM–PM AI rule).',
          'Bovine placentation is cotyledonary (70–120 placentomes).'
        ],
        examPointsAm: [
          'የላም የእርግዝና ጊዜ በአማካይ 283 ቀናት ሲሆን የEstrous ዑደት 21 ቀናት ነው።',
          'ላም እንቁላል የምትጥለው (ovulation) የstanding estrus ካበቃ ከ10–14 ሰዓት በኋላ ነው።'
        ]
      },

      male_reproductive: {
        title: 'Male Reproductive System (Bull)',
        titleAm: 'የወንድ ከብት የመራቢያ ሥርዓት (በሬ)',
        detailedExplanation: 'The bull reproductive tract includes paired vertical testes inside a pendulous scrotum, epididymis, ductus deferens, accessory sex glands (vesicular, prostate, bulbourethral), and a fibroelastic penis featuring an S-shaped sigmoid flexure.',
        detailedExplanationAm: 'የበሬ የመራቢያ ሥርዓት በስክሮተም ውስጥ ያሉ ሁለት ቆለጦችን (testes)፣ ኤፒዲዲሚስን እና በእረፍት ጊዜ "S" ቅርጽ (sigmoid flexure) የሚይዝ ፋይብሮኤላስቲክ ፔኒስን ያካትታል።',
        terminology: [
          { term: 'Pampiniform Plexus', def: 'Counter-current vascular heat exchanger keeping testes 2–4°C cooler than core body temperature.' },
          { term: 'Sigmoid Flexure', def: 'S-shaped bend of the fibroelastic penis that straightens rapidly during erection.' },
          { term: 'Scrotal Circumference', def: 'Key breeding soundness measurement correlated with sperm output and fertility.' }
        ],
        mainFunctions: [
          'Continuous spermatogenesis and testosterone production (Leydig cells).',
          'Sperm maturation and storage in the tail of the epididymis.',
          'Rapid copulation and semen deposition in the cranial vagina.'
        ],
        relationships: 'Testes hang between the hindlimbs; the sigmoid flexure lies caudal to the scrotum and extends cranially along the ventral abdominal wall.',
        physiologicalImportance: 'Bull Breeding Soundness Examination (BSE) and artificial insemination genetics multiply herd productivity across thousands of offspring.',
        examPoints: [
          'Testes must remain 2–4°C below core body temperature for normal spermatogenesis.',
          'The fibroelastic penis achieves erection by straightening the sigmoid flexure rather than large diameter swelling.',
          'The narrow sigmoid flexure is a frequent site of urinary stone obstruction (urolithiasis) in steers.'
        ],
        examPointsAm: [
          'የበሬ ቆለጦች ጤናማ ስፐርም ለማምረት ከሰውነት ሙቀት በ2–4°C ቀዝቃዛ መሆን አለባቸው።'
        ]
      }
    }
  }
};
