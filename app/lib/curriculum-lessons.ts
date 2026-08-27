import type { OrganId } from "./anatomy-data";
import type { GradeLevel, SystemId, LessonSection, ExamQuestion, KeyTerm } from "./curriculum-data";

export type LessonDef = {
  id: string;
  grade: GradeLevel;
  systemId: SystemId;
  organIds: OrganId[];
  title: string;
  summary: string;
  objectives: string[];
  sections: LessonSection[];
  keyTerms: KeyTerm[];
  examQuestions: ExamQuestion[];
  examTips: string[];
  commonMistakes: string[];
};

export const lessons: LessonDef[] = [
  // ── GRADE 10 ──────────────────────────────────────────────────────────────
  {
    id: "transport-cardiovascular",
    grade: 10,
    systemId: "cardiovascular",
    organIds: ["heart"],
    title: "Transport in the Human Body",
    summary:
      "The heart is a double pump driving two circuits: the pulmonary loop (heart→lungs→heart) and the systemic loop (heart→body→heart). Four chambers, valves, and a septum ensure oxygenated and deoxygenated blood never mix. Arteries, veins, and capillaries form a branching network where gases, nutrients, and wastes are exchanged at the tissue level.",
    objectives: [
      "Describe the structure of the heart: four chambers, valves, septum, and major vessels",
      "Explain the concept of double circulation and its efficiency",
      "Compare the structure and function of arteries, veins, and capillaries",
      "Trace the path of blood through the heart, lungs, and body",
      "Describe the composition and functions of blood",
    ],
    sections: [
      {
        heading: "The Heart: Structure and Function",
        diagram: "heart-internal",
        diagramCaption: "Internal structure of the human heart showing chambers, valves, and major blood vessels.",
        content: [
          "The heart is a hollow, muscular organ about the size of a fist, located in the thoracic cavity between the lungs. It is made of cardiac muscle (myocardium) which contracts rhythmically and does not fatigue.",
          "The heart has four chambers: the right atrium and left atrium (upper chambers that receive blood) and the right ventricle and left ventricle (lower chambers that pump blood out).",
          "The septum is a thick muscular wall that divides the left and right sides of the heart. It prevents oxygenated blood (left side) from mixing with deoxygenated blood (right side).",
          "Valves ensure one-way flow of blood: the tricuspid valve (right atrioventricular valve) sits between the right atrium and right ventricle; the bicuspid/mitral valve (left atrioventricular valve) sits between the left atrium and left ventricle. Semilunar valves are found at the base of the pulmonary artery and aorta.",
          "The left ventricle has the thickest muscular wall because it must pump blood to the entire body (systemic circulation), whereas the right ventricle only pumps blood to the nearby lungs (pulmonary circulation).",
        ],
      },
      {
        heading: "Double Circulation",
        content: [
          "Blood passes through the heart twice in one complete circuit — this is called double circulation.",
          "Pulmonary circulation: deoxygenated blood leaves the right ventricle via the pulmonary artery → lungs (picks up O₂, releases CO₂) → returns to the left atrium via the pulmonary vein.",
          "Systemic circulation: oxygenated blood leaves the left ventricle via the aorta → body tissues (delivers O₂, picks up CO₂) → returns to the right atrium via the vena cava.",
          "Double circulation is efficient because it maintains a high pressure for blood flow to the body. If blood went to the body directly from the lungs (single circulation, as in fish), the pressure would drop after passing through the lungs' narrow capillaries.",
        ],
      },
      {
        heading: "Blood Vessels",
        diagram: "blood-vessels",
        diagramCaption: "Comparison of artery, vein, and capillary structure.",
        content: [
          "Arteries carry blood away from the heart. They have thick, elastic walls to withstand high pressure, a narrow lumen, and no valves. Most carry oxygenated blood (exception: pulmonary artery carries deoxygenated blood).",
          "Veins carry blood towards the heart. They have thinner walls, a wider lumen, and contain valves to prevent backflow (blood moves at low pressure). Most carry deoxygenated blood (exception: pulmonary vein carries oxygenated blood).",
          "Capillaries are the smallest blood vessels, with walls only one cell thick. They form networks (capillary beds) around tissues and are the site of gas, nutrient, and waste exchange between blood and cells via diffusion.",
          "The thin walls of capillaries allow efficient diffusion: oxygen and nutrients move from the blood into the tissue cells, while carbon dioxide and waste products move from the cells into the blood.",
        ],
      },
      {
        heading: "Composition and Functions of Blood",
        content: [
          "Red blood cells (erythrocytes): biconcave disc shape (increases surface area), no nucleus (more room for haemoglobin), contain haemoglobin which carries oxygen. Made in bone marrow, live about 120 days.",
          "White blood cells (leucocytes): larger than RBCs, have a nucleus, fight infection. Two main types: lymphocytes (produce antibodies) and phagocytes (engulf pathogens).",
          "Platelets (thrombocytes): cell fragments that clump together to form a plug at wound sites, initiating blood clotting. This prevents blood loss and entry of pathogens.",
          "Plasma: the liquid part of blood (mostly water), transports dissolved substances — digested food, hormones, urea, carbon dioxide — and maintains blood pressure.",
        ],
      },
    ],
    keyTerms: [
      { term: "Double circulation", definition: "Blood passes through the heart twice in one complete circuit — once to the lungs, once to the body" },
      { term: "Septum", definition: "The muscular wall dividing the left and right sides of the heart, preventing blood mixing" },
      { term: "Atrium", definition: "Upper chamber of the heart that receives blood returning to the heart" },
      { term: "Ventricle", definition: "Lower chamber of the heart that pumps blood out under high pressure" },
      { term: "Artery", definition: "Blood vessel carrying blood away from the heart; thick walls, high pressure" },
      { term: "Vein", definition: "Blood vessel carrying blood back to the heart; thinner walls, valves present" },
      { term: "Capillary", definition: "Microscopic blood vessel with walls one cell thick; site of substance exchange" },
      { term: "Haemoglobin", definition: "The iron-containing protein in red blood cells that carries oxygen" },
    ],
    examQuestions: [
      { type: "short", marks: 4, question: "Name the four chambers of the human heart.", answer: "Left atrium, right atrium, left ventricle, right ventricle." },
      { type: "short", marks: 3, question: "Explain why the wall of the left ventricle is thicker than the wall of the right ventricle.", answer: "The left ventricle pumps blood to the entire body (systemic circulation), which requires high pressure. The right ventricle only pumps blood to the lungs (pulmonary circulation), which are nearby and require less force." },
      { type: "long", marks: 5, question: "Describe TWO structural differences between arteries and veins and explain the function of each difference.", answer: "1) Arteries have thick muscular and elastic walls — to withstand and maintain the high pressure of blood pumped from the heart. Veins have thin walls — blood is at low pressure. 2) Veins have valves — to prevent the backflow of blood since pressure is low. Arteries do not need valves because the high pressure keeps blood moving forward." },
      { type: "short", marks: 2, question: "Why are capillary walls only one cell thick?", answer: "So that substances (oxygen, nutrients, carbon dioxide, wastes) can diffuse efficiently between the blood and the surrounding tissue cells." },
      { type: "short", marks: 3, question: "Describe the role of haemoglobin in red blood cells.", answer: "Haemoglobin is an iron-containing protein that binds to oxygen in the lungs and releases it to body tissues. Its biconc disc shape and lack of nucleus maximise the amount of haemoglobin each cell can carry." },
    ],
    examTips: [
      "When labelling a heart diagram, remember that left and right are reversed — the left side of the heart appears on the right side of the diagram (as if looking at someone face-on).",
      "Use the phrase 'away from' to remember arteries: Arteries carry blood AWAY from the heart.",
      "The pulmonary artery is the only artery carrying deoxygenated blood, and the pulmonary vein is the only vein carrying oxygenated blood — know these exceptions.",
      "When describing blood flow, always mention whether blood is oxygenated or deoxygenated at each stage.",
    ],
    commonMistakes: [
      "Confusing the left and right sides of the heart in diagrams.",
      "Saying arteries 'always carry oxygenated blood' — the pulmonary artery carries deoxygenated blood.",
      "Forgetting that veins have valves — this is a common exam mark.",
      "Writing that capillaries 'pump' blood — they do not; they are passive exchange vessels.",
    ],
  },
  {
    id: "gaseous-exchange-respiratory",
    grade: 10,
    systemId: "respiratory",
    organIds: ["lungs"],
    title: "Gaseous Exchange & Breathing",
    summary:
      "Air travels from the nose/mouth through the trachea and bronchi into the lungs, ending at the alveoli. Oxygen diffuses from alveolar air into the blood; carbon dioxide diffuses the other way. Breathing is driven by the diaphragm and intercostal muscles, which change the volume — and hence the pressure — inside the chest cavity.",
    objectives: [
      "Describe the pathway of air from the nose to the alveoli",
      "Explain the mechanism of inhalation and exhalation in terms of pressure and volume",
      "Describe how gas exchange occurs at the alveoli and why the alveoli are well adapted for it",
      "Explain the effects of smoking on the respiratory system",
    ],
    sections: [
      {
        heading: "The Pathway of Air",
        content: [
          "Air enters through the nasal cavity where it is warmed, moistened, and filtered (hairs and mucus trap dust and pathogens).",
          "Air then passes through the pharynx and larynx (voice box) into the trachea (windpipe), which is kept open by C-shaped rings of cartilage.",
          "The trachea divides into two bronchi (one per lung), which branch repeatedly into smaller bronchioles, ending in clusters of alveoli (air sacs).",
          "The alveoli are surrounded by a dense network of capillaries. Gas exchange occurs across the thin alveolar walls.",
        ],
      },
      {
        heading: "The Alveoli: Adaptations for Gas Exchange",
        diagram: "alveoli-gas-exchange",
        diagramCaption: "Structure of an alveolus and gas exchange with surrounding capillaries.",
        content: [
          "Alveoli are tiny, balloon-like air sacs at the end of the bronchioles. There are millions in each lung, giving a total surface area of about 70 m² — roughly the size of a tennis court.",
          "The alveolar wall and capillary wall are each one cell thick, making the total diffusion distance very short (about 1 µm).",
          "Each alveolus is surrounded by a dense capillary network, maintaining a steep concentration gradient for oxygen and carbon dioxide.",
          "Alveoli are lined with a surfactant (a lipid secretion) which reduces surface tension and prevents them from collapsing.",
          "Moist inner lining allows gases to dissolve before diffusing across the membrane.",
        ],
      },
      {
        heading: "Mechanism of Breathing",
        diagram: "breathing-mechanism",
        diagramCaption: "Comparison of inhalation and exhalation showing diaphragm and rib movement.",
        content: [
          "Inhalation (breathing in): the diaphragm contracts and flattens; the external intercostal muscles contract, pulling the ribs up and out. This increases the volume of the thoracic cavity. The increased volume lowers the pressure inside the lungs (Boyle's Law). Air flows in from the higher atmospheric pressure outside.",
          "Exhalation (breathing out): the diaphragm relaxes and domes upward; the intercostal muscles relax, and the ribs move down and in. This decreases the volume of the thoracic cavity. The decreased volume raises the pressure inside the lungs. Air flows out down the pressure gradient.",
          "Breathing is an involuntary action controlled by the medulla oblongata in the brain, which monitors carbon dioxide levels in the blood.",
        ],
      },
      {
        heading: "Effects of Smoking",
        content: [
          "Tar in cigarette smoke coats the alveoli, reducing surface area for gas exchange and can cause emphysema (alveolar walls break down).",
          "Carbon monoxide binds irreversibly to haemoglobin, reducing oxygen transport capacity of the blood.",
          "Nicotine narrows blood vessels, raising blood pressure and increasing risk of heart disease.",
          "Smoke paralyses cilia in the trachea, so mucus and trapped pathogens accumulate — leading to 'smoker's cough' and bronchitis.",
          "Carcinogens in tar can cause lung cancer.",
        ],
      },
    ],
    keyTerms: [
      { term: "Alveoli", definition: "Tiny air sacs in the lungs where gas exchange takes place; millions per lung" },
      { term: "Diaphragm", definition: "Dome-shaped muscle below the lungs that drives breathing" },
      { term: "Inhalation", definition: "Drawing air into the lungs; diaphragm contracts, volume increases, pressure drops" },
      { term: "Exhalation", definition: "Expelling air from the lungs; diaphragm relaxes, volume decreases, pressure rises" },
      { term: "Trachea", definition: "The windpipe; carries air to the bronchi, kept open by cartilage rings" },
      { term: "Intercostal muscles", definition: "Muscles between the ribs that move the ribcage during breathing" },
      { term: "Diffusion", definition: "Movement of particles from an area of high concentration to low concentration" },
    ],
    examQuestions: [
      { type: "short", marks: 3, question: "Describe THREE ways in which alveoli are adapted for efficient gas exchange.", answer: "1) Very thin walls (one cell thick) for short diffusion distance. 2) Large surface area (millions of alveoli) for maximum exchange. 3) Dense capillary network maintains a steep concentration gradient." },
      { type: "long", marks: 6, question: "Explain the mechanism of inhalation in terms of pressure, volume, and muscle action.", answer: "The diaphragm contracts and flattens, while the external intercostal muscles contract, pulling the ribs upward and outward. This increases the volume of the thoracic cavity. As volume increases, the pressure inside the lungs decreases below atmospheric pressure. Air flows into the lungs down the pressure gradient until pressures equalise." },
      { type: "short", marks: 3, question: "Explain why the trachea is kept open by rings of cartilage.", answer: "The cartilage rings prevent the trachea from collapsing when air pressure changes during breathing or when the body moves. They keep the airway open at all times." },
      { type: "short", marks: 3, question: "Describe how carbon monoxide in cigarette smoke affects the blood.", answer: "Carbon monoxide binds to haemoglobin irreversibly, forming carboxyhaemoglobin. This reduces the amount of haemoglobin available to carry oxygen, meaning less oxygen reaches body tissues." },
    ],
    examTips: [
      "Always describe breathing in terms of volume and pressure: 'volume increases → pressure decreases → air flows in'.",
      "Remember the order: diaphragm contracts → volume increases → pressure drops → air flows in. Never say 'sucks in'.",
      "When describing alveolar adaptations, mention BOTH the structural feature AND why it helps (e.g. 'thin walls → short diffusion distance').",
    ],
    commonMistakes: [
      "Saying the diaphragm 'pushes air out' — it relaxes, which decreases volume and increases pressure.",
      "Confusing inhalation and exhalation muscle actions.",
      "Writing 'air is sucked in' — air moves down a pressure gradient, it is not 'sucked'.",
      "Forgetting that gas exchange is by DIFFUSION, not active transport.",
    ],
  },
  {
    id: "nutrition-digestive",
    grade: 10,
    systemId: "digestive",
    organIds: ["liver", "intestine", "pancreas"],
    title: "Nutrition & the Digestive System",
    summary:
      "Food is broken down mechanically (chewing, churning) and chemically (enzymes) into absorbable nutrients. Amylase breaks starch into sugars, protease breaks proteins into amino acids, and lipase breaks fats into fatty acids and glycerol. The liver produces bile to emulsify fats, and the pancreas supplies enzymes to the small intestine, whose villi absorb the products of digestion.",
    objectives: [
      "Distinguish between mechanical and chemical digestion",
      "Name the enzymes involved and their substrates and products",
      "Explain the role of bile and the liver in digestion",
      "Describe how villi and microvilli increase absorption surface area",
      "Trace food through the alimentary canal",
    ],
    sections: [
      {
        heading: "Types of Digestion",
        content: [
          "Mechanical digestion: physical breakdown of food into smaller pieces — chewing with teeth, churning by the muscular stomach wall. This increases the surface area for enzymes to act on.",
          "Chemical digestion: enzymes break large, insoluble molecules into small, soluble ones that can be absorbed. Enzymes are biological catalysts — they speed up reactions without being used up.",
          "Enzymes are specific: each acts on only one substrate. They work best at an optimum temperature (about 37 °C in humans) and an optimum pH.",
        ],
      },
      {
        heading: "Digestive Enzymes",
        content: [
          "Amylase: breaks down starch → simple sugars (maltose). Found in saliva (mouth) and pancreatic juice (small intestine).",
          "Protease (e.g. pepsin): breaks down proteins → amino acids. Pepsin works in the stomach at pH 2. Other proteases work in the small intestine at a more alkaline pH.",
          "Lipase: breaks down fats (lipids) → fatty acids + glycerol. Secreted by the pancreas into the small intestine.",
          "All enzymes end in '-ase'. The substrate usually gives the first part of the name: amyl-ase (starch), prote-ase (protein), lip-ase (lipid).",
        ],
      },
      {
        heading: "Role of the Liver and Bile",
        diagram: "digestive-system",
        diagramCaption: "Overview of the digestive system showing liver, pancreas, and intestines.",
        content: [
          "The liver produces bile, which is stored in the gall bladder and released into the small intestine when fat is present.",
          "Bile is NOT an enzyme — it does not break chemical bonds. It emulsifies fats: physically breaking large fat droplets into many smaller ones.",
          "Emulsification increases the surface area of fats so that lipase can act on them more efficiently.",
          "Bile is alkaline, which helps neutralise the acidic chyme coming from the stomach and provides the optimum pH for pancreatic enzymes in the small intestine.",
        ],
      },
      {
        heading: "Absorption in the Small Intestine",
        content: [
          "The small intestine is lined with villi — finger-like projections that greatly increase the surface area for absorption. Each villus is covered in microvilli, further increasing the surface.",
          "Each villus has a rich network of capillaries that absorb amino acids and sugars, and a lacteal (lymph vessel) that absorbs fatty acids and glycerol.",
          "The villus wall is thin (one cell thick) for rapid diffusion.",
          "Absorbed nutrients are transported in the blood to the liver via the hepatic portal vein for processing.",
          "The large intestine reabsorbs water from the remaining indigestible material, forming faeces.",
        ],
      },
    ],
    keyTerms: [
      { term: "Digestion", definition: "The breakdown of large, insoluble food molecules into small, soluble ones that can be absorbed" },
      { term: "Enzyme", definition: "A biological catalyst that speeds up chemical reactions without being used up" },
      { term: "Bile", definition: "A substance produced by the liver that emulsifies fats and neutralises stomach acid — NOT an enzyme" },
      { term: "Villi", definition: "Finger-like projections in the small intestine that increase absorption surface area" },
      { term: "Emulsification", definition: "Physical breaking of large fat droplets into smaller ones (by bile) to increase surface area" },
      { term: "Absorption", definition: "Movement of digested nutrients from the intestine into the blood or lymph" },
    ],
    examQuestions: [
      { type: "short", marks: 3, question: "Name the enzyme that breaks down starch and state its substrate and products.", answer: "Amylase; substrate = starch; products = simple sugars (maltose)." },
      { type: "long", marks: 5, question: "Explain the role of bile in digestion and why it is important even though it is not an enzyme.", answer: "Bile is produced by the liver and stored in the gall bladder. It emulsifies fats — physically breaking large fat droplets into many smaller ones, increasing the surface area for lipase to act on. Bile is also alkaline, neutralising the acidic chyme from the stomach and providing the optimum pH for pancreatic enzymes. It is not an enzyme because it does not break chemical bonds; it only breaks up fat droplets physically." },
      { type: "short", marks: 4, question: "Describe TWO ways villi are adapted for efficient absorption.", answer: "1) Thin walls (one cell thick) for short diffusion distance. 2) Large surface area (finger-like projections, with microvilli) for maximum absorption. 3) Rich capillary network for rapid transport. 4) Lacteal for fat absorption. (Any two.)" },
      { type: "short", marks: 2, question: "Distinguish between mechanical and chemical digestion.", answer: "Mechanical digestion is the physical breakdown of food (e.g. chewing, churning). Chemical digestion uses enzymes to break chemical bonds in large molecules." },
    ],
    examTips: [
      "Remember: bile is NOT an enzyme — examiners often test this distinction.",
      "Learn the enzyme–substrate–product table: amylase/starch/sugars, protease/protein/amino acids, lipase/fats/fatty acids + glycerol.",
      "Use '-ase' as the clue: the first part of the enzyme name usually tells you the substrate.",
    ],
    commonMistakes: [
      "Calling bile an enzyme — it is not; it emulsifies fats but does not break chemical bonds.",
      "Confusing the substrate and product of an enzyme (e.g. saying amylase breaks down proteins).",
      "Forgetting that the liver produces bile (not the gall bladder — the gall bladder only stores it).",
      "Saying villi 'digest' food — they absorb the products of digestion, they don't digest.",
    ],
  },
  // ── GRADE 11 ──────────────────────────────────────────────────────────────
  {
    id: "excretion-urinary",
    grade: 11,
    systemId: "excretory",
    organIds: ["kidneys"],
    title: "Excretion & the Urinary System",
    summary:
      "Excretion is the removal of metabolic waste — mainly urea, excess salts, and water. The kidneys filter the blood: each contains about a million nephrons. Filtration occurs in the Bowman's capsule; useful substances are reabsorbed along the tubules; extra waste is secreted. The hormone ADH adjusts water reabsorption so the body stays in balance (osmoregulation).",
    objectives: [
      "Define excretion and distinguish it from egestion",
      "Describe the macroscopic structure of the kidney",
      "Describe the structure and function of the nephron",
      "Explain the three stages of urine formation: filtration, reabsorption, and secretion",
      "Explain the role of ADH in osmoregulation",
    ],
    sections: [
      {
        heading: "What Is Excretion?",
        content: [
          "Excretion is the removal of metabolic waste products produced by chemical reactions in the body. The main excretory products are: carbon dioxide (lungs), urea (kidneys), excess salts and water (kidneys and skin).",
          "Excretion is different from egestion: egestion is the removal of undigested food (faeces) from the gut — these substances never entered the body's metabolism.",
          "Urea is produced in the liver when excess amino acids are broken down (deamination). The amino group is converted to ammonia, then to urea, which is transported in the blood to the kidneys.",
        ],
      },
      {
        heading: "Structure of the Kidney",
        diagram: "kidney-longitudinal",
        diagramCaption: "Longitudinal section of the kidney showing cortex, medulla, and renal pelvis.",
        content: [
          "The kidneys are bean-shaped organs behind the abdominal cavity. Each receives blood via the renal artery and drains via the renal vein.",
          "Three regions are visible in a longitudinal section: the cortex (outer layer, where filtration occurs), the medulla (inner layer, containing the loops of Henle and collecting ducts), and the renal pelvis (central cavity where urine collects before passing to the bladder via the ureter).",
          "The functional unit of the kidney is the nephron. Each kidney has about 1.2 million nephrons.",
        ],
      },
      {
        heading: "The Nephron and Urine Formation",
        diagram: "nephron-structure",
        diagramCaption: "Structure of a nephron showing Bowman's capsule, tubules, and collecting duct.",
        content: [
          "Each nephron has five parts: Bowman's capsule, proximal convoluted tubule, loop of Henle, distal convoluted tubule, and collecting duct.",
          "Stage 1 — Filtration: Blood enters the glomerulus (a knot of capillaries) under high pressure. Small molecules (water, salts, urea, glucose) are forced through the capillary wall into the Bowman's capsule. Large molecules (proteins, blood cells) are too big and stay in the blood. The filtrate is called glomerular filtrate.",
          "Stage 2 — Reabsorption: As the filtrate flows along the tubules, useful substances are reabsorbed back into the blood: all glucose (by active transport), most water (by osmosis, controlled by ADH), and some salts. This happens mainly in the proximal convoluted tubule and the loop of Henle.",
          "Stage 3 — Secretion: Extra waste products (e.g. excess potassium, drugs) are actively pumped from the blood into the tubule — this is active secretion, adding to what will become urine.",
          "The remaining fluid (urine) passes through the collecting duct to the renal pelvis, down the ureter, and into the bladder.",
        ],
      },
      {
        heading: "Osmoregulation and ADH",
        content: [
          "Osmoregulation is the control of water and salt balance in the body. The kidneys adjust how much water is reabsorbed based on the body's needs.",
          "When the blood is too concentrated (body is dehydrated), the hypothalamus detects this and triggers the pituitary gland to release ADH (anti-diuretic hormone). ADH makes the collecting duct walls more permeable to water, so MORE water is reabsorbed → less, more concentrated urine is produced.",
          "When the blood is too dilute (body has too much water), less ADH is released. The collecting duct walls become less permeable, so LESS water is reabsorbed → more, dilute urine is produced.",
          "This is a negative feedback mechanism: the response (water reabsorption) reverses the change (blood concentration).",
        ],
      },
    ],
    keyTerms: [
      { term: "Excretion", definition: "Removal of metabolic waste products from the body (urea, CO₂, excess salts and water)" },
      { term: "Nephron", definition: "The functional unit of the kidney that filters blood and forms urine" },
      { term: "Glomerulus", definition: "A knot of capillaries inside Bowman's capsule where filtration occurs under pressure" },
      { term: "Filtration", definition: "Passive movement of small molecules from blood into the Bowman's capsule under pressure" },
      { term: "Reabsorption", definition: "Return of useful substances (glucose, water, salts) from the filtrate back into the blood" },
      { term: "Osmoregulation", definition: "The control of water and salt balance in the body" },
      { term: "ADH", definition: "Anti-diuretic hormone; increases water reabsorption in the collecting duct" },
      { term: "Deamination", definition: "The removal of the amino group from excess amino acids in the liver, producing urea" },
    ],
    examQuestions: [
      { type: "short", marks: 2, question: "Distinguish between excretion and egestion.", answer: "Excretion is the removal of metabolic waste (urea, CO₂) from the body. Egestion is the removal of undigested food (faeces) from the gut." },
      { type: "long", marks: 6, question: "Describe the three stages of urine formation in the nephron.", answer: "1) Filtration: blood enters the glomerulus under high pressure; small molecules (water, salts, urea, glucose) are forced into the Bowman's capsule, while large molecules and blood cells stay in the blood. 2) Reabsorption: as filtrate flows along the tubules, useful substances are reabsorbed — all glucose (active transport), most water (osmosis, regulated by ADH), and some salts. 3) Secretion: extra wastes are actively pumped from the blood into the tubule. The remaining fluid is urine." },
      { type: "short", marks: 4, question: "Explain what happens when the body is dehydrated in terms of ADH and urine output.", answer: "When dehydrated, blood becomes concentrated. The hypothalamus triggers the pituitary to release more ADH. ADH makes the collecting duct more permeable to water, so more water is reabsorbed into the blood. Result: less, more concentrated urine is produced." },
      { type: "short", marks: 3, question: "Why are proteins and blood cells not found in the glomerular filtrate?", answer: "They are too large to pass through the capillary walls of the glomerulus. Only small molecules are filtered through." },
    ],
    examTips: [
      "Know the difference between excretion and egestion — this is a very common 2-mark question.",
      "Remember the three stages of urine formation in order: filtration → reabsorption → secretion.",
      "ADH = 'anti-diuretic' — it works against diuresis (urine production), so more ADH = less urine.",
      "Filtration is passive (driven by pressure); reabsorption and secretion can be active (require energy).",
    ],
    commonMistakes: [
      "Confusing filtration with reabsorption — filtration happens first, reabsorption happens after.",
      "Saying 'proteins are reabsorbed' — proteins are NOT filtered in the first place (too large).",
      "Saying ADH increases urine output — it DECREASES urine (increases water reabsorption).",
      "Confusing the liver (produces urea) with the kidneys (excrete urea).",
    ],
  },
  // ── GRADE 12 ──────────────────────────────────────────────────────────────
  {
    id: "nervous-system-brain",
    grade: 12,
    systemId: "nervous",
    organIds: ["brain"],
    title: "The Nervous System & the Brain",
    summary:
      "The nervous system detects stimuli and coordinates rapid responses. Neurons carry electrical impulses. The brain processes information: the cerebrum handles voluntary action and thought, the cerebellum coordinates balance, and the medulla controls vital reflexes. A reflex arc is a rapid, involuntary protective response that passes through the spinal cord without needing the brain.",
    objectives: [
      "Describe the structure and function of a neuron",
      "Identify the main parts of the brain and their functions",
      "Explain how a nerve impulse is transmitted and crosses a synapse",
      "Describe the reflex arc and explain its protective role",
      "Distinguish between the central and peripheral nervous systems",
    ],
    sections: [
      {
        heading: "The Neuron",
        diagram: "neuron-structure",
        diagramCaption: "Structure of a neuron showing dendrites, cell body, axon, and myelin sheath.",
        content: [
          "A neuron (nerve cell) is the functional unit of the nervous system. It carries electrical impulses.",
          "Three main parts: dendrites (branched extensions that receive impulses from other neurons), the cell body (contains the nucleus and controls the cell's activities), and the axon (a long fibre that carries the impulse away from the cell body).",
          "The myelin sheath is a fatty, insulating layer around the axon (made by Schwann cells). It speeds up the impulse by causing it to 'jump' between gaps (nodes of Ranvier) — this is called saltatory conduction.",
          "There are three types of neurons: sensory neurons (carry impulses from receptors to the CNS), motor neurons (carry impulses from the CNS to effectors), and relay/interneurons (connect sensory and motor neurons within the CNS).",
        ],
      },
      {
        heading: "The Brain",
        diagram: "brain-sagittal",
        diagramCaption: "Sagittal section of the brain showing cerebrum, cerebellum, and medulla.",
        content: [
          "The brain has three main regions relevant to CAPS: the cerebrum, cerebellum, and medulla oblongata.",
          "Cerebrum: the largest part, divided into left and right hemispheres. Controls voluntary movement, thought, memory, reasoning, and the senses. The outer layer (cerebral cortex) is folded to increase surface area.",
          "Cerebellum: located below the cerebrum at the back of the skull. Controls balance, posture, and the coordination of smooth, precise movements.",
          "Medulla oblongata: at the base of the brain, connecting to the spinal cord. Controls involuntary, vital functions: heart rate, breathing rate, blood pressure, and reflexes like swallowing and coughing.",
        ],
      },
      {
        heading: "The Synapse",
        content: [
          "A synapse is the small gap between two neurons (or between a neuron and an effector). The impulse cannot jump the gap electrically — it is carried across by chemicals called neurotransmitters.",
          "When an impulse reaches the end of an axon, it triggers the release of neurotransmitters into the synaptic gap. These diffuse across the gap and bind to receptors on the next neuron, starting a new impulse.",
          "Synapses ensure one-way transmission of impulses (neurotransmitters are only released from the presynaptic side). They also allow integration — a neuron may receive signals from many others before 'deciding' whether to fire.",
        ],
      },
      {
        heading: "The Reflex Arc",
        diagram: "reflex-arc",
        diagramCaption: "The reflex arc pathway showing receptor, sensory neuron, spinal cord, motor neuron, and effector.",
        content: [
          "A reflex is a rapid, involuntary, automatic response to a stimulus. It does not require the brain — the spinal cord coordinates it, making it much faster than a voluntary response.",
          "The reflex arc pathway: stimulus → receptor → sensory neuron → spinal cord (relay neuron) → motor neuron → effector → response.",
          "Example: pulling your hand away from a hot object. The heat (stimulus) is detected by pain receptors in the skin. The impulse travels via a sensory neuron to the spinal cord, which immediately sends a signal via a motor neuron to the arm muscles (effector) to pull the hand away — all before the brain is even aware of the heat.",
          "Reflexes are protective: they prevent damage by responding faster than conscious thought could.",
        ],
      },
    ],
    keyTerms: [
      { term: "Neuron", definition: "A nerve cell that carries electrical impulses" },
      { term: "Dendrite", definition: "Branched extension of a neuron that receives impulses" },
      { term: "Axon", definition: "Long fibre of a neuron that carries impulses away from the cell body" },
      { term: "Myelin sheath", definition: "Fatty insulating layer around the axon that speeds up impulse transmission" },
      { term: "Synapse", definition: "The gap between two neurons; crossed by neurotransmitters" },
      { term: "Cerebrum", definition: "Largest part of the brain; controls voluntary movement, thought, and senses" },
      { term: "Cerebellum", definition: "Part of the brain that controls balance and coordination of movement" },
      { term: "Medulla oblongata", definition: "Base of the brain; controls involuntary vital functions (heart rate, breathing)" },
      { term: "Reflex arc", definition: "The pathway of a reflex action through the spinal cord" },
    ],
    examQuestions: [
      { type: "short", marks: 3, question: "Name the three main parts of the brain and state ONE function of each.", answer: "Cerebrum — voluntary movement and thought; Cerebellum — balance and coordination; Medulla oblongata — controls heart rate and breathing." },
      { type: "long", marks: 6, question: "Describe the pathway of a reflex arc and explain why reflexes are important.", answer: "The reflex arc: stimulus → receptor → sensory neuron → spinal cord → relay neuron → motor neuron → effector → response. The impulse reaches the spinal cord, which sends a motor signal directly without waiting for the brain. Reflexes are important because they are rapid and involuntary, protecting the body from harm (e.g. pulling away from a hot object before the brain processes the pain). They are faster than voluntary responses because the brain is not involved in the initial response." },
      { type: "short", marks: 4, question: "Describe the structure and function of the myelin sheath.", answer: "The myelin sheath is a fatty, insulating layer made by Schwann cells that wraps around the axon. It speeds up nerve impulse transmission by causing the impulse to jump between the nodes of Ranvier (saltatory conduction)." },
      { type: "short", marks: 3, question: "Explain how a nerve impulse crosses a synapse.", answer: "When an impulse reaches the end of an axon, neurotransmitters are released into the synaptic gap. These diffuse across the gap and bind to receptors on the next neuron, triggering a new impulse. This ensures one-way transmission." },
    ],
    examTips: [
      "Learn the reflex arc sequence in order — it's worth 5-6 marks in exams.",
      "Remember: reflexes go through the spinal cord, NOT the brain. The brain is informed AFTER the response has happened.",
      "Myelin sheath = insulation + speed. No myelin = slower impulse (as in multiple sclerosis).",
      "The medulla controls involuntary functions — if a question mentions 'without thinking', the answer is probably the medulla.",
    ],
    commonMistakes: [
      "Saying the reflex arc involves the brain — it doesn't; it goes through the spinal cord.",
      "Confusing the cerebrum (voluntary) with the cerebellum (balance/coordination) — they sound similar.",
      "Forgetting to mention neurotransmitters when describing the synapse.",
      "Saying the myelin sheath 'protects' the axon — its main function is insulation and speeding the impulse.",
    ],
  },
  {
    id: "eye-vision",
    grade: 12,
    systemId: "sensory",
    organIds: ["eyeball"],
    title: "The Eye & Vision",
    summary:
      "The eye focuses light onto the retina. The cornea does most of the light bending; the lens fine-tunes focus by changing shape (accommodation). The iris adjusts pupil size to control light entry. Rods and cones in the retina convert light into nerve impulses sent to the brain via the optic nerve.",
    objectives: [
      "Label the parts of the eye and state their functions",
      "Explain accommodation for near and distant vision",
      "Describe the pupil reflex in bright and dim light",
      "Distinguish between rods and cones",
      "Explain the blind spot and the fovea",
    ],
    sections: [
      {
        heading: "Structure of the Eye",
        diagram: "eye-cross-section",
        diagramCaption: "Cross-section of the human eye showing cornea, lens, retina, and optic nerve.",
        content: [
          "Cornea: transparent outer layer at the front of the eye. It does most of the refraction (bending of light) because light travels from air into the dense cornea.",
          "Iris: coloured ring of muscle that controls the size of the pupil. Contains circular muscles (constrict pupil) and radial muscles (dilate pupil).",
          "Pupil: the hole in the centre of the iris that lets light into the eye. Its size is controlled by the iris.",
          "Lens: flexible, biconvex structure behind the pupil. It fine-tunes focusing by changing shape (accommodation).",
          "Retina: light-sensitive layer at the back of the eye containing photoreceptors (rods and cones).",
          "Optic nerve: carries nerve impulses from the retina to the brain.",
          "Fovea: small yellow spot on the retina with the highest concentration of cones — area of sharpest vision.",
          "Blind spot: where the optic nerve leaves the eye — no photoreceptors, so no image is detected here.",
        ],
      },
      {
        heading: "Accommodation",
        content: [
          "Accommodation is the process by which the lens changes shape to focus light from objects at different distances onto the retina.",
          "Near object (closer than 6 m): ciliary muscles CONTRACT, the suspensory ligaments go SLACK, and the lens becomes THICKER and more rounded (greater refractive power).",
          "Distant object (further than 6 m): ciliary muscles RELAX, the suspensory ligaments pull TIGHT, and the lens becomes THINNER and flatter (less refraction needed since the cornea already does most of the bending).",
          "Memory aid: Near = ciliary Contracts = lens Thick. Distant = ciliary Relaxes = lens Thin.",
        ],
      },
      {
        heading: "The Pupil Reflex",
        content: [
          "Bright light: the circular muscles of the iris CONTRACT and the radial muscles RELAX → pupil constricts (becomes smaller) → less light enters → protects the retina from damage.",
          "Dim light: the radial muscles CONTRACT and the circular muscles RELAX → pupil dilates (becomes larger) → more light enters → allows vision in low light.",
          "This is a reflex — it is involuntary and automatic, controlled by the brain stem.",
        ],
      },
      {
        heading: "Photoreceptors: Rods and Cones",
        content: [
          "Rods: function in dim light, detect black and white (not colour), more numerous (about 120 million), distributed across the retina (not in the fovea).",
          "Cones: function in bright light, detect colour (red, green, blue), less numerous (about 6 million), concentrated in the fovea.",
          "The fovea has only cones, which is why it gives the sharpest, colour vision in bright light. In dim light, we see better from the side (off-centre) because rods are distributed across the rest of the retina.",
        ],
      },
    ],
    keyTerms: [
      { term: "Accommodation", definition: "The lens changing shape to focus light from objects at different distances onto the retina" },
      { term: "Cornea", definition: "Transparent front layer of the eye; does most of the light refraction" },
      { term: "Retina", definition: "Light-sensitive layer at the back of the eye containing rods and cones" },
      { term: "Rods", definition: "Photoreceptors active in dim light; detect black and white" },
      { term: "Cones", definition: "Photoreceptors active in bright light; detect colour" },
      { term: "Fovea", definition: "Area of the retina with the highest density of cones; sharpest vision" },
      { term: "Blind spot", definition: "Where the optic nerve leaves the eye; no photoreceptors" },
      { term: "Pupil reflex", definition: "Involuntary change in pupil size in response to light intensity" },
    ],
    examQuestions: [
      { type: "long", marks: 5, question: "Describe the process of accommodation for a near object.", answer: "The ciliary muscles contract, which causes the suspensory ligaments to become slack. With the ligaments slack, the lens becomes thicker and more rounded due to its natural elasticity. The thicker lens refracts light more, allowing the image to be focused on the retina. This enables a near object to be seen clearly." },
      { type: "short", marks: 4, question: "Distinguish between rods and cones in terms of light, colour, and location.", answer: "Rods: work in dim light, detect black and white, found across the retina (not in the fovea). Cones: work in bright light, detect colour, concentrated in the fovea." },
      { type: "short", marks: 3, question: "Explain what happens to the pupil when a person walks into a dark room.", answer: "In dim light, the radial muscles of the iris contract and the circular muscles relax. The pupil dilates (becomes larger), allowing more light to enter the eye, improving vision in the dark." },
      { type: "short", marks: 2, question: "Why is there no vision at the blind spot?", answer: "The blind spot is where the optic nerve leaves the eye. There are no photoreceptors (rods or cones) at this point, so no image can be detected." },
    ],
    examTips: [
      "Accommodation: remember the pairs — Near = Contract + Thick; Distant = Relax + Thin.",
      "When describing accommodation, always mention BOTH the ciliary muscles AND the suspensory ligaments.",
      "Rods = dim light, black/white; Cones = bright light, colour. Easy to remember: 'c' in cones = colour.",
      "The blind spot is a favourite exam question — always mention 'no photoreceptors'.",
    ],
    commonMistakes: [
      "Saying the ciliary muscles 'relax' for near vision — they CONTRACT for near, relax for distant.",
      "Saying the lens 'changes position' — it doesn't; it changes SHAPE.",
      "Confusing the iris (muscle controlling pupil) with the lens (focusing).",
      "Writing that rods detect colour — they detect black and white only.",
    ],
  },
  {
    id: "blood-sugar-pancreas",
    grade: 12,
    systemId: "endocrine",
    organIds: ["pancreas"],
    title: "Homeostasis: Blood Sugar & the Pancreas",
    summary:
      "Blood glucose must stay within a narrow range. After eating, the pancreas releases insulin, causing cells to take up glucose and the liver to store it as glycogen — lowering blood sugar. Between meals, the pancreas releases glucagon, causing the liver to break down glycogen — raising blood sugar. This is a negative feedback loop.",
    objectives: [
      "Define homeostasis and negative feedback",
      "Describe the role of insulin in lowering blood glucose",
      "Describe the role of glucagon in raising blood glucose",
      "Distinguish between Type 1 and Type 2 diabetes",
      "Draw and interpret a negative feedback diagram for blood glucose regulation",
    ],
    sections: [
      {
        heading: "Homeostasis and Negative Feedback",
        content: [
          "Homeostasis is the maintenance of a constant internal environment despite changes in external conditions. It keeps variables like blood glucose, body temperature, and water balance within a narrow range.",
          "Negative feedback is the mechanism that achieves homeostasis: a change from the set point is detected → a corrective response reverses the change → the system returns to normal.",
          "Components: receptor (detects change), control centre (processes signal, sends instructions), effector (carries out the response).",
        ],
      },
      {
        heading: "Regulating Blood Glucose",
        content: [
          "Blood glucose rises after eating (especially carbohydrates). It falls during exercise or fasting when cells use glucose for respiration.",
          "The pancreas monitors blood glucose levels. It has two types of endocrine cells: beta cells (produce insulin) and alpha cells (produce glucagon).",
          "When blood glucose is HIGH: beta cells release insulin. Insulin causes: (1) body cells to take up glucose, (2) liver and muscle cells to convert glucose to glycogen for storage. Result: blood glucose decreases.",
          "When blood glucose is LOW: alpha cells release glucagon. Glucagon causes: (1) liver to break down glycogen into glucose, (2) glucose is released into the blood. Result: blood glucose increases.",
          "Insulin and glucagon are antagonistic hormones — they have opposite effects, maintaining glucose at the set point.",
        ],
      },
      {
        heading: "Diabetes",
        content: [
          "Diabetes is a condition where blood glucose is not properly regulated — glucose levels remain too high (hyperglycaemia).",
          "Type 1 diabetes: the pancreas produces NO insulin (often because beta cells have been destroyed by the immune system). Treatment: insulin injections before meals. Usually diagnosed in childhood.",
          "Type 2 diabetes: cells become resistant to insulin (they do not respond properly). The pancreas may still produce insulin. Treatment: diet management, exercise, and sometimes medication. Usually develops in adulthood and is linked to obesity.",
          "Symptoms of diabetes: excessive thirst, frequent urination, weight loss, fatigue, blurred vision. Untreated diabetes can lead to kidney damage, blindness, and nerve damage.",
        ],
      },
    ],
    keyTerms: [
      { term: "Homeostasis", definition: "The maintenance of a constant internal environment despite external changes" },
      { term: "Negative feedback", definition: "A mechanism that reverses a change from the set point to restore balance" },
      { term: "Insulin", definition: "Hormone released by the pancreas when blood glucose is high; lowers blood glucose" },
      { term: "Glucagon", definition: "Hormone released by the pancreas when blood glucose is low; raises blood glucose" },
      { term: "Glycogen", definition: "The storage form of glucose in the liver and muscles" },
      { term: "Diabetes", definition: "A condition where blood glucose is not properly regulated" },
    ],
    examQuestions: [
      { type: "long", marks: 6, question: "Describe how the pancreas and liver regulate blood glucose after a carbohydrate-rich meal.", answer: "After eating, blood glucose rises above the set point. The pancreas detects this and beta cells release insulin. Insulin causes body cells to take up glucose from the blood. It also causes the liver and muscle cells to convert glucose into glycogen for storage. These actions lower blood glucose back to the set point. This is a negative feedback mechanism: the response (lowering glucose) reverses the change (rising glucose)." },
      { type: "short", marks: 3, question: "Explain what happens when blood glucose drops below normal.", answer: "The pancreas detects low blood glucose and alpha cells release glucagon. Glucagon causes the liver to break down stored glycogen into glucose, which is released into the blood. Blood glucose rises back to the set point." },
      { type: "short", marks: 4, question: "Distinguish between Type 1 and Type 2 diabetes.", answer: "Type 1: the pancreas produces no insulin; treated with insulin injections; usually begins in childhood. Type 2: cells are resistant to insulin (pancreas may still produce it); managed with diet and exercise; usually develops in adulthood, linked to obesity." },
      { type: "short", marks: 2, question: "Define homeostasis.", answer: "The maintenance of a constant internal environment despite changes in external conditions." },
    ],
    examTips: [
      "Always describe the FULL negative feedback loop: change detected → hormone released → effect → reversal of change.",
      "Remember: insulin LOWERS glucose, glucagon RAISES glucose. They are antagonistic (opposite effects).",
      "In an exam diagram, always draw arrows in the correct direction: high glucose → insulin, low glucose → glucagon.",
      "Type 1 = no insulin (pancreas fails). Type 2 = insulin resistance (cells fail). Know the difference.",
    ],
    commonMistakes: [
      "Saying insulin 'breaks down' glucose — it causes cells to TAKE UP glucose and the liver to STORE it as glycogen.",
      "Confusing glycogen and glucose — glycogen is the STORED form.",
      "Saying glucagon is produced by the liver — it's produced by the PANCREAS (alpha cells); the liver is the effector that responds.",
      "Writing 'positive feedback' instead of 'negative feedback'.",
    ],
  },
  {
    id: "temperature-skin",
    grade: 12,
    systemId: "integumentary",
    organIds: ["skin"],
    title: "Homeostasis: Temperature & the Skin",
    summary:
      "The skin helps keep body temperature near 37 °C. When hot, sweat glands produce sweat (evaporation cools the skin) and blood vessels in the dermis dilate (vasodilation → more heat lost). When cold, you sweat less and blood vessels constrict (vasoconstriction → less heat lost). Shivering also generates heat. This is controlled by the hypothalamus via negative feedback.",
    objectives: [
      "Describe the layers of the skin and their functions",
      "Explain vasodilation and vasoconstriction in temperature regulation",
      "Describe the role of sweating in cooling the body",
      "Explain how the hypothalamus coordinates temperature regulation",
      "Describe how temperature regulation is a negative feedback process",
    ],
    sections: [
      {
        heading: "Layers of the Skin",
        diagram: "skin-layers",
        diagramCaption: "Cross-section of human skin showing epidermis, dermis, and hypodermis with glands and blood vessels.",
        content: [
          "Epidermis: the outermost layer. Made of several layers of cells. The top layer is dead, keratinised cells that form a waterproof barrier. No blood vessels. Contains melanocytes that produce melanin (skin pigment, UV protection).",
          "Dermis: the middle layer, thicker and living. Contains blood vessels, nerve endings, sweat glands, sebaceous (oil) glands, and hair follicles. The dermis is where temperature regulation happens (vasodilation/vasoconstriction of blood vessels, sweat production).",
          "Hypodermis (subcutaneous layer): the deepest layer, mainly fat (adipose tissue). Acts as insulation (traps heat) and an energy store. Also cushions the body.",
        ],
      },
      {
        heading: "When the Body Is Too Hot",
        content: [
          "Vasodilation: the smooth muscles in the walls of skin blood vessels relax, widening the vessels. More blood flows near the skin surface, so more heat is radiated and conducted away from the body.",
          "Sweating: sweat glands in the dermis produce sweat, which is released onto the skin surface. As sweat evaporates, it takes heat energy (latent heat of vaporisation) from the skin, cooling the body.",
          "Less insulation: body hair lies flat (erector muscles relax), reducing the insulating layer of trapped air.",
          "Behavioural responses: seeking shade, drinking water, wearing light clothing.",
        ],
      },
      {
        heading: "When the Body Is Too Cold",
        content: [
          "Vasoconstriction: the smooth muscles in skin blood vessels contract, narrowing the vessels. Less blood flows near the surface, so less heat is lost by radiation.",
          "Shivering: skeletal muscles contract rapidly and involuntarily, generating heat through respiration.",
          "Piloerection (goosebumps): erector muscles contract, making hairs stand up. This traps a layer of air next to the skin, which acts as insulation (more effective in furry animals than humans).",
          "Behavioural responses: putting on more clothes, curling up (reduces surface area), seeking warmth.",
        ],
      },
      {
        heading: "The Role of the Hypothalamus",
        content: [
          "The hypothalamus is the body's thermostat, located in the brain. It receives signals from: thermoreceptors in the skin (detect external temperature) and thermoreceptors in the brain (detect blood temperature).",
          "When blood temperature rises above 37 °C: the hypothalamus sends nerve impulses to the skin to cause vasodilation and sweating, and to reduce shivering.",
          "When blood temperature falls below 37 °C: the hypothalamus sends nerve impulses to cause vasoconstriction, shivering, and piloerection.",
          "This is negative feedback: the response (cooling or warming) reverses the change (rise or fall in temperature), returning the body to the set point of 37 °C.",
        ],
      },
    ],
    keyTerms: [
      { term: "Vasodilation", definition: "Widening of skin blood vessels to increase blood flow and heat loss" },
      { term: "Vasoconstriction", definition: "Narrowing of skin blood vessels to reduce blood flow and conserve heat" },
      { term: "Hypothalamus", definition: "The part of the brain that acts as the body's thermostat, controlling temperature" },
      { term: "Epidermis", definition: "The outermost, waterproof, non-vascular layer of the skin" },
      { term: "Dermis", definition: "The middle layer of the skin; contains blood vessels, nerves, and glands" },
      { term: "Hypodermis", definition: "The deepest layer; mainly fat for insulation and energy storage" },
      { term: "Melanin", definition: "Skin pigment produced by melanocytes; protects against UV radiation" },
    ],
    examQuestions: [
      { type: "long", marks: 6, question: "Describe how the body responds when core temperature rises above 37 °C and explain how this is a negative feedback mechanism.", answer: "The hypothalamus detects the rise in blood temperature via thermoreceptors. It sends nerve impulses to the skin to: (1) cause vasodilation — blood vessels widen, more blood flows near the surface, more heat is radiated away; (2) stimulate sweat glands — sweat is produced and evaporates, removing heat from the skin. This lowers body temperature back to the set point. It is negative feedback because the response (cooling) reverses the original change (temperature rise), returning the system to normal." },
      { type: "short", marks: 3, question: "Explain how shivering helps to raise body temperature.", answer: "Skeletal muscles contract rapidly and involuntarily (shivering). This contraction requires energy from respiration, which releases heat as a by-product, warming the body." },
      { type: "short", marks: 4, question: "Describe the structure and function of the three layers of the skin.", answer: "Epidermis: outer layer, dead waterproof cells, acts as a barrier. Dermis: middle layer, contains blood vessels, nerves, sweat glands, and hair follicles; site of temperature regulation. Hypodermis: deepest layer, fat tissue for insulation and energy storage." },
      { type: "short", marks: 2, question: "Why does sweating cool the body?", answer: "When sweat evaporates from the skin, it takes heat energy (latent heat of vaporisation) from the body, lowering skin temperature." },
    ],
    examTips: [
      "Always link the response to the mechanism: vasodilation → more blood → more heat loss; vasoconstriction → less blood → less heat loss.",
      "Mention the hypothalamus as the control centre — it detects AND coordinates the response.",
      "When describing negative feedback, use the words: 'detects', 'corrects', 'reverses', 'returns to set point'.",
      "Evaporation is the key to sweating — not the sweat itself, but its evaporation removes heat.",
    ],
    commonMistakes: [
      "Saying sweating 'releases' heat — sweating cools by EVAPORATION, which removes heat from the skin.",
      "Confusing vasodilation and vasoconstriction — dilate = widen (hot), constrict = narrow (cold).",
      "Forgetting to mention the hypothalamus — temperature regulation is controlled by the brain, not just the skin.",
      "Saying blood vessels 'move' — they don't move, they widen and narrow (dilate and constrict).",
    ],
  },
  {
    id: "homeostasis-overview",
    grade: 12,
    systemId: "endocrine",
    organIds: ["pancreas", "skin", "kidneys"],
    title: "Homeostasis: Bringing It Together",
    summary:
      "Homeostasis keeps the internal environment constant. Three key examples: the pancreas regulates blood glucose (insulin/glucagon), the skin and hypothalamus regulate body temperature (sweating, vasodilation/vasoconstriction, shivering), and the kidneys regulate water balance (ADH). All use negative feedback — a change is detected, and the response reverses it.",
    objectives: [
      "Define homeostasis and explain its importance",
      "Give three examples of homeostasis in the human body",
      "Explain how negative feedback maintains balance in each example",
      "Identify the receptor, control centre, and effector in each homeostatic mechanism",
      "Compare nervous and hormonal responses in homeostasis",
    ],
    sections: [
      {
        heading: "The Principle of Homeostasis",
        content: [
          "Homeostasis is the maintenance of a constant internal environment — temperature, blood glucose, water balance, pH, and salt concentration are all kept within narrow limits.",
          "It is essential because enzymes work best at specific temperatures and pH values. If conditions change too much, enzymes denature and metabolic reactions stop.",
          "Every homeostatic mechanism has three components: a receptor (detects the change), a control centre (processes the information and sends instructions), and an effector (carries out the corrective response).",
        ],
      },
      {
        heading: "Three Key Examples",
        content: [
          "1. Blood glucose regulation: Receptor = pancreas (detects glucose). Effectors = liver and body cells (take up glucose or release glucose). Hormones = insulin (lowers) and glucagon (raises). Control = negative feedback.",
          "2. Temperature regulation: Receptors = thermoreceptors in skin and hypothalamus. Control centre = hypothalamus. Effectors = skin blood vessels (vasodilation/vasoconstriction), sweat glands (sweating), skeletal muscles (shivering).",
          "3. Water balance (osmoregulation): Receptor = hypothalamus (detects blood concentration). Control = pituitary gland releases ADH. Effector = kidneys (adjust water reabsorption in collecting ducts).",
        ],
      },
      {
        heading: "Nervous vs Hormonal Control",
        content: [
          "Nervous system: fast (milliseconds), electrical impulses via neurons, short-lived, very specific (targets one organ), used for rapid responses like reflexes and temperature regulation.",
          "Endocrine (hormonal) system: slower (seconds to minutes), chemical messengers (hormones) in the blood, longer-lasting, broader (can affect many organs), used for ongoing regulation like blood glucose and water balance.",
          "Both systems work together in homeostasis: the hypothalamus coordinates both nervous (temperature) and hormonal (water balance via ADH) responses. The pancreas uses hormones (insulin/glucagon) for blood glucose.",
        ],
      },
    ],
    keyTerms: [
      { term: "Homeostasis", definition: "The maintenance of a constant internal environment despite external changes" },
      { term: "Negative feedback", definition: "A control mechanism that reverses a deviation from the set point" },
      { term: "Set point", definition: "The normal value that a regulated variable is maintained around" },
      { term: "Receptor", definition: "A cell or organ that detects a change (stimulus) in the internal environment" },
      { term: "Effector", definition: "An organ or gland that carries out the corrective response" },
      { term: "Antagonistic hormones", definition: "Two hormones with opposite effects (e.g. insulin and glucagon)" },
    ],
    examQuestions: [
      { type: "long", marks: 8, question: "Describe THREE homeostatic mechanisms in the human body. For each, name the receptor, the effector, and how the response restores balance.", answer: "1) Blood glucose: Receptor = pancreas. When glucose is high, pancreas releases insulin; effectors = liver and body cells take up glucose and store it as glycogen → glucose falls to set point. When low, glucagon causes liver to release glucose → glucose rises. 2) Temperature: Receptors = thermoreceptors in skin and hypothalamus. When too hot, effectors = skin blood vessels dilate and sweat glands produce sweat → heat lost → temperature falls. When too cold, blood vessels constrict and muscles shiver → heat conserved and generated → temperature rises. 3) Water balance: Receptor = hypothalamus. When blood is concentrated, pituitary releases ADH; effector = kidneys reabsorb more water → blood dilutes → water returns to set point." },
      { type: "short", marks: 3, question: "Explain why homeostasis is important for enzyme function.", answer: "Enzymes work best at an optimum temperature (about 37 °C) and pH. If the temperature rises too high, enzymes denature (their shape changes) and they stop working. If conditions change too much, metabolic reactions slow down or stop, which can be fatal." },
      { type: "short", marks: 3, question: "Compare nervous and hormonal control in terms of speed and duration.", answer: "Nervous: fast (milliseconds), short-lived, very specific. Hormonal: slower (seconds to minutes), longer-lasting, can affect multiple organs." },
    ],
    examTips: [
      "When describing a homeostatic mechanism, always identify the receptor, control centre, and effector.",
      "Use the phrase 'returns to the set point' to show you understand negative feedback.",
      "For comparison questions, use a table format in your answer: Speed | Duration | Specificity.",
      "The hypothalamus is involved in both temperature AND water regulation — don't forget it appears in two mechanisms.",
    ],
    commonMistakes: [
      "Describing positive feedback instead of negative — homeostasis is ALWAYS negative feedback.",
      "Forgetting to mention that the response REVERSES the change — the key point of negative feedback.",
      "Confusing the receptor (detects) with the effector (responds) — these are different structures.",
      "Saying hormones are 'fast' — hormonal responses are slower than nervous responses.",
    ],
  },
];
