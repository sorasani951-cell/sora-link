/**
 * Wolkite Digital Hub — Animal Anatomy 3D Explorer
 * Separate Assessment & Quiz Question Bank (Part 6)
 *
 * Modes supported:
 *   A. mcq        — Multiple Choice Questions
 *   B. identify3d — 3D Identification Mode (click target mesh on 3D cow)
 *   C. label3d    — Label the highlighted 3D Anatomical Structure
 *   D. truefalse  — True or False
 *   E. matching   — Match Structure with Its Function
 *   F. challenge  — Random Anatomy Challenge (mixed pool)
 */
export const QUIZ_BANK = {
  cattle: {
    mcq: [
      {
        id: 'mcq_1', topic: 'digestive',
        question: 'Which compartment of the bovine stomach is the ONLY true glandular stomach secreting HCl and pepsinogen?',
        options: ['Rumen', 'Reticulum', 'Omasum', 'Abomasum'],
        correctIndex: 3,
        explanation: 'The abomasum is the 4th and only true glandular stomach compartment; rumen, reticulum, and omasum are aglandular forestomachs.',
        explanationAm: 'Abomasum ብቻ ነው HCl እና pepsinogen የሚያመነጭ እውነተኛው የጨጓራ ክፍል።'
      },
      {
        id: 'mcq_2', topic: 'digestive',
        question: 'What is the primary physiological role of bovine saliva (100–180 L/day)?',
        options: ['Enzymatic starch digestion via amylase', 'Buffering ruminal VFAs with bicarbonate & phosphate', 'Secreting hydrochloric acid', 'Emulsifying dietary fats'],
        correctIndex: 1,
        explanation: 'Bovine saliva contains virtually no amylase; its massive volume of NaHCO3 and Na2HPO4 maintains rumen pH around 6.0–6.8.',
        explanationAm: 'የከብት ምራቅ ዋና ተግባር በRumen ውስጥ የሚፈጠረውን አሲድ ማለዘብ (buffer ማድረግ) ነው።'
      },
      {
        id: 'mcq_3', topic: 'digestive',
        question: 'Hardware disease (traumatic reticulopericarditis) occurs because which stomach compartment lies directly caudal to the diaphragm and heart?',
        options: ['Abomasum', 'Omasum', 'Reticulum', 'Cecum'],
        correctIndex: 2,
        explanation: 'Heavy swallowed metal settles in the cranial honeycomb reticulum and can pierce the thin diaphragm directly into the pericardium.',
        explanationAm: 'Reticulum ከልብ በቀጭኑ Diaphragm ብቻ ስለሚለይ የገባ ሽቦ/ሚስማር ወደ ልብ ሊወጋ ይችላል።'
      },
      {
        id: 'mcq_4', topic: 'skeletal',
        question: 'What is the correct permanent dental formula of adult cattle (Bos taurus)?',
        options: ['2 × (I 3/3, C 1/1, P 4/4, M 2/3)', '2 × (I 0/4, C 0/0, P 3/3, M 3/3) = 32', '2 × (I 2/2, C 1/1, P 3/3, M 3/3)', '2 × (I 0/3, C 1/1, P 4/3, M 3/3)'],
        correctIndex: 1,
        explanation: 'Cattle lack upper incisors and canines (replaced by the fibrous dental pad), giving 32 permanent teeth.',
        explanationAm: 'ከብቶች የላይኛው የፊት ጥርስ ስለሌላቸው ጠቅላላ 32 ቋሚ ጥርሶች አሏቸው።'
      },
      {
        id: 'mcq_5', topic: 'urinary',
        question: 'Which anatomical feature is uniquely characteristic of bovine kidneys among major farm animals?',
        options: ['Smooth bean-shaped surface with large renal pelvis', 'External multipyramidal lobulation (15–25 lobes) with no renal pelvis', 'Single fused pelvic kidney', 'Left kidney positioned cranial to the heart'],
        correctIndex: 1,
        explanation: 'Cattle kidneys are externally lobulated (resembling a cluster of grapes) and the left kidney is displaced rightward by the full rumen.',
        explanationAm: 'የከብት ኩላሊቶች በውጪ ከ15–25 ሎቦች ተከፋፍለው ይታያሉ።'
      },
      {
        id: 'mcq_6', topic: 'circulatory',
        question: 'Approximately how much blood must perfuse the mammary gland of a dairy cow to synthesize 1 liter of milk?',
        options: ['20–40 liters', '80–100 liters', '400–500 liters', '1,500–2,000 liters'],
        correctIndex: 2,
        explanation: 'Synthesizing 1 liter of milk requires 400–500 liters of blood flow through the udder capillary bed.',
        explanationAm: '1 ሊትር ወተት ለማምረት ከ400–500 ሊትር ደም በጡቱ ውስጥ መዘዋወር አለበት።'
      },
      {
        id: 'mcq_7', topic: 'respiratory',
        question: 'What is the primary muscular mechanism driving active inhalation in cattle?',
        options: ['Cranial doming of the diaphragm', 'Caudal flattening of the diaphragm and outward costal lift', 'Contraction of the rumen pillars', 'Passive elastic recoil of the lungs'],
        correctIndex: 1,
        explanation: 'Diaphragm contraction flattens it caudally, increasing thoracic volume and lowering alveolar pressure below atmospheric pressure.',
        explanationAm: 'Diaphragm ወደ ኋላ ሲዘረጋ የደረት ክፍተት ስለሚሰፋ አየር ወደ ሳንባ ይገባል።'
      },
      {
        id: 'mcq_8', topic: 'nervous',
        question: 'Which cranial nerve directly controls reticuloruminal motility, rumination, and eructation?',
        options: ['Optic nerve (CN II)', 'Trigeminal nerve (CN V)', 'Vagus nerve (CN X)', 'Hypoglossal nerve (CN XII)'],
        correctIndex: 2,
        explanation: 'Parasympathetic fibers of the vagus nerve (CN X) regulate forestomach contractions; vagal injury causes vagal indigestion.',
        explanationAm: 'Vagus nerve (CN X) የRumen እና Reticulum እንቅስቃሴን ይቆጣጠራል።'
      },
      {
        id: 'mcq_9', topic: 'female_reproductive',
        question: 'When does ovulation typically occur in a normal cycling cow?',
        options: ['24 hours before standing estrus begins', 'At the exact start of estrus', '10–14 hours AFTER the end of standing estrus', '7 days after estrus'],
        correctIndex: 2,
        explanation: 'Cows ovulate 10–14 hours after standing estrus ends, which forms the physiological basis for the AM–PM artificial insemination rule.',
        explanationAm: 'ላም እንቁላል የምትጥለው standing estrus ካበቃ ከ10–14 ሰዓት በኋላ ነው።'
      },
      {
        id: 'mcq_10', topic: 'male_reproductive',
        question: 'How does the fibroelastic penis of a bull primarily achieve erection?',
        options: ['Massive increase in shaft diameter only', 'Straightening of the S-shaped sigmoid flexure', 'Filling of the os penis bone', 'Contraction of the diaphragm'],
        correctIndex: 1,
        explanation: 'The fibroelastic bull penis straightens its sigmoid flexure upon relaxation of the retractor penis muscle and moderate corpus cavernosum pressure.',
        explanationAm: 'የበሬ ፔኒስ በእረፍት ጊዜ የታጠፈውን Sigmoid flexure በመዘርጋት ይቆማል።'
      }
    ],

    identify3d: [
      { id: 'id_1', topic: 'digestive', targetMesh: 'rumen', view: 'left', prompt: 'Identify the RUMEN (largest fermentation chamber) in the 3D cattle model.', explanation: 'The rumen occupies nearly the entire left half of the abdominal cavity (+Z side) and ferments cellulose into VFAs.', explanationAm: 'Rumen በግራ የሆድ ክፍል የሚገኝ ትልቁ የማብላላት ክፍል ነው።' },
      { id: 'id_2', topic: 'digestive', targetMesh: 'abomasum', view: 'right', prompt: 'Identify the ABOMASUM (true glandular stomach) in the 3D cattle model.', explanation: 'The abomasum lies on the ventral right abdominal floor (-Z) and secretes HCl and pepsinogen.', explanationAm: 'Abomasum በቀኝ ታችኛው የሆድ ክፍል የሚገኝ እውነተኛው ጨጓራ ነው።' },
      { id: 'id_3', topic: 'digestive', targetMesh: 'omasum', view: 'right', prompt: 'Identify the OMASUM (manyplies — water-absorbing compartment) in the 3D cow.', explanation: 'The spherical omasum sits on the right cranioventral side (-Z), absorbing 60–70% of water and bicarbonate.', explanationAm: 'Omasum በቀኝ በኩል የሚገኝ ውሃ የሚመጥ ክፍል ነው።' },
      { id: 'id_4', topic: 'circulatory', targetMesh: 'heart', view: 'left', prompt: 'Identify the BOVINE HEART in the 3D cattle model.', explanation: 'The heart sits obliquely in the ventral cranial thorax (3rd–6th intercostal space), just cranial to the diaphragm and reticulum.', explanationAm: 'ልብ በደረት ታችኛው ክፍል ከDiaphragm እና Reticulum ፊት ለፊት ይገኛል።' },
      { id: 'id_5', topic: 'respiratory', targetMesh: 'diaphragm', view: 'left', prompt: 'Identify the DIAPHRAGM separating the thoracic and abdominal cavities.', explanation: 'The dome-shaped diaphragm is the primary inspiratory muscle; it flattens caudally during inhalation.', explanationAm: 'Diaphragm የደረት እና የሆድ ክፍተቶችን የሚለይ ዋና የመተንፈሻ ጡንቻ ነው።' },
      { id: 'id_6', topic: 'urinary', targetMesh: 'kidneys', view: 'right', prompt: 'Identify the LOBULATED KIDNEYS in the dorsal sublumbar abdomen.', explanation: 'Cattle kidneys are externally lobulated and positioned dorsally on the right/sublumbar side due to rumen displacement.', explanationAm: 'የከብት ኩላሊቶች በጀርባ ታችኛው የሆድ ክፍል (ወደ ቀኝ) ይገኛሉ።' },
      { id: 'id_7', topic: 'nervous', targetMesh: 'brain_cns', view: 'front', prompt: 'Identify the BRAIN (Encephalon) inside the cranial cavity.', explanation: 'The brain integrates sensory input and houses the medullary vagal centers controlling rumen motility.', explanationAm: 'አንጎል በራስ ቅል ውስጥ የሚገኝ ዋና የቁጥጥር ማዕከል ነው።' },
      { id: 'id_8', topic: 'female_reproductive', targetMesh: 'uterus_cervix', view: 'back', prompt: 'Identify the BICORNUATE UTERUS & CERVIX in the pelvic cavity.', explanation: 'The bovine uterus lies in the pelvic cavity ventral to the rectum and dorsal to the urinary bladder.', explanationAm: 'የላም ማህፀን በዳሌ ክፍተት ከRectum በታች ይገኛል።' }
    ],

    label3d: [
      { id: 'lbl_1', topic: 'digestive', targetMesh: 'reticulum', view: 'left', options: ['Reticulum (Honeycomb)', 'Omasum (Manyplies)', 'Cecum', 'Urinary Bladder'], correctIndex: 0, explanation: 'This cranial-ventral stomach chamber is the Reticulum, directly caudal to the diaphragm and heart.', explanationAm: 'ይህ ከልብ ጀርባ የሚገኘው የጨጓራ ክፍል Reticulum ነው።' },
      { id: 'lbl_2', topic: 'digestive', targetMesh: 'liver', view: 'right', options: ['Rumen', 'Liver & Gallbladder', 'Lungs', 'Pancreas'], correctIndex: 1, explanation: 'The dark-red organ pushed to the right cranial abdomen caudal to the diaphragm is the Liver (Hepar).', explanationAm: 'በቀኝ የሆድ ክፍል ከDiaphragm ጀርባ የሚገኘው ጉበት (Liver) ነው።' },
      { id: 'lbl_3', topic: 'respiratory', targetMesh: 'lungs', view: 'left', options: ['Thoracic Cage', 'Bovine Lungs', 'Esophagus', 'Liver'], correctIndex: 1, explanation: 'The dorsal-lateral thoracic organs flanking the heart are the heavily lobulated Bovine Lungs.', explanationAm: 'በደረት ክፍተት ልብን ከበው የሚገኙት ሳንባዎች (Lungs) ናቸው።' },
      { id: 'lbl_4', topic: 'integumentary', targetMesh: 'mammary_udder', view: 'right', options: ['Abomasum', 'Mammary Gland (Udder)', 'Urinary Bladder', 'Brisket'], correctIndex: 1, explanation: 'Located in the caudal ventral inguinal region, the Udder consists of four independent milk-secreting quarters.', explanationAm: 'በኋላ እግሮች መካከል የሚገኘው ጡት (Udder) ነው።' },
      { id: 'lbl_5', topic: 'digestive', targetMesh: 'large_intestine', view: 'right', options: ['Spiral Colon (Large Intestine)', 'Reticulum', 'Trachea', 'Spinal Cord'], correctIndex: 0, explanation: 'The coiled disc in the right mid-caudal abdomen is the Spiral Colon (Ansa spiralis) of the large intestine.', explanationAm: 'በቀኝ ሆድ ውስጥ የተጠቀለለው ትልቁ አንጀት (Spiral Colon) ነው።' },
      { id: 'lbl_6', topic: 'external', targetMesh: 'withers_region', view: 'left', options: ['Brisket', 'Withers (Interscapular Region)', 'Paralumbar Fossa', 'Caudal Tail'], correctIndex: 1, explanation: 'The prominent dorsal ridge between the scapulae is the Withers, used for measuring cattle height.', explanationAm: 'በትከሻዎች መካከል ያለው ከፍ ያለ ጀርባ Withers ይባላል።' }
    ],

    truefalse: [
      { id: 'tf_1', topic: 'digestive', statement: 'Cattle rely primarily on dietary glucose absorbed directly from the rumen rather than hepatic gluconeogenesis.', answer: false, explanation: 'False — rumen microbes ferment almost all dietary glucose into VFAs; cattle depend on liver gluconeogenesis from propionate for blood glucose.', explanationAm: 'ሐሰት — ከብቶች ግሉኮስ የሚያገኙት ጉበት ከPropionate በሚሰራው gluconeogenesis ነው።' },
      { id: 'tf_2', topic: 'skeletal', statement: 'Adult cattle have 13 pairs of ribs and lack a bony clavicle.', answer: true, explanation: 'True — Bos taurus has 13 pairs of ribs and attaches the forelimbs to the thorax via muscular synsarcosis.', explanationAm: 'እውነት — ከብቶች 13 ጥንድ የጎድን አጥንት አላቸው፣ clavicle ግን የላቸውም።' },
      { id: 'tf_3', topic: 'urinary', statement: 'In a healthy cow, the full rumen displaces the left kidney toward the right side of the abdomen.', answer: true, explanation: 'True — the pendulous left kidney is pushed across the midline to the right by the massive left-sided rumen.', explanationAm: 'እውነት — ግዙፉ Rumen ግራ ኩላሊቱን ወደ ቀኝ በኩል ይገፋዋል።' },
      { id: 'tf_4', topic: 'integumentary', statement: 'The four quarters of a cow\'s udder share a single common milk cistern internally.', answer: false, explanation: 'False — all four quarters are anatomically independent with separate duct systems and streak canals.', explanationAm: 'ሐሰት — አራቱ የጡት ክፍሎች በውስጥ በፍጹም አይገናኙም።' },
      { id: 'tf_5', topic: 'respiratory', statement: 'Ruminants possess a tracheal bronchus branching directly off the trachea to ventilate the right cranial lung lobe.', answer: true, explanation: 'True — the bronchus trachealis is a characteristic anatomical feature of ruminants and swine.', explanationAm: 'እውነት — የቀኝ የላይኛውን ሳንባ የሚመግብ Tracheal bronchus አላቸው።' },
      { id: 'tf_6', topic: 'circulatory', statement: 'Venous blood draining the bovine rumen and intestines enters the caudal vena cava directly without passing through the liver.', answer: false, explanation: 'False — GI venous blood travels first through the hepatic portal vein to the liver for VFA metabolism and ammonia detoxification.', explanationAm: 'ሐሰት — ከጨጓራና አንጀት የሚመጣ ደም መጀመሪያ በHepatic portal vein ወደ ጉበት ይገባል።' },
      { id: 'tf_7', topic: 'muscular', statement: 'ATP is required for skeletal muscle relaxation (detaching myosin heads) as well as muscle contraction.', answer: true, explanation: 'True — without ATP, actin–myosin cross-bridges remain locked, which is why rigor mortis occurs after death.', explanationAm: 'እውነት — ATP ለጡንቻ መኮማተርም ሆነ ለመዘናጋት የግድ ያስፈልጋል።' },
      { id: 'tf_8', topic: 'female_reproductive', statement: 'The average gestation length of cattle (Bos taurus) is approximately 283 days.', answer: true, explanation: 'True — bovine gestation averages ~283 days (roughly 9 months) with a 21-day estrous cycle.', explanationAm: 'እውነት — የላም የእርግዝና ጊዜ በአማካይ 283 ቀናት ነው።' }
    ],

    matching: [
      {
        id: 'match_digestive',
        topic: 'digestive',
        title: 'Match the Ruminant Stomach Compartment with Its Function',
        pairs: [
          { structure: 'Rumen', function: 'Anaerobic microbial fermentation of cellulose into VFAs' },
          { structure: 'Reticulum', function: 'Initiates regurgitation contractions & traps foreign metal' },
          { structure: 'Omasum', function: 'Absorbs 60–70% of water and bicarbonate via muscular laminae' },
          { structure: 'Abomasum', function: 'True glandular stomach secreting HCl and pepsinogen' }
        ]
      },
      {
        id: 'match_systems',
        topic: 'circulatory',
        title: 'Match the Bovine Organ with Its Primary Physiological Role',
        pairs: [
          { structure: 'Diaphragm', function: 'Flattens caudally to generate negative inspiratory pressure' },
          { structure: 'Liver', function: 'Converts ruminal propionate to glucose (gluconeogenesis)' },
          { structure: 'Lobulated Kidneys', function: 'Glomerular filtration and urea conservation/recycling' },
          { structure: 'Vagus Nerve (CN X)', function: 'Autonomic control of reticuloruminal motility & eructation' }
        ]
      },
      {
        id: 'match_external',
        topic: 'external',
        title: 'Match the Bovine Structure with Its Clinical/Anatomical Significance',
        pairs: [
          { structure: 'Left Paralumbar Fossa', function: 'Clinical window for rumen auscultation and bloat relief' },
          { structure: 'Salivary Glands', function: 'Secrete 100–180 L/day of alkaline bicarbonate buffer' },
          { structure: 'Tunica flava abdominis', function: 'Elastic connective sling supporting the heavy rumen' },
          { structure: 'Cervical Annular Rings', function: '3–4 fibrous folds protecting the uterus during AI/pregnancy' }
        ]
      }
    ]
  }
};
