import type { OrganId } from "./anatomy-data";

// ── Structure & content for the CAPS Life Sciences Gr.10–12 sections ───────
// All prose is English for now; when translations are added the content can
// be split into locale files. Structure (IDs, organ refs, grades) stays here.

export type SystemId =
  | "cardiovascular"
  | "respiratory"
  | "digestive"
  | "excretory"
  | "nervous"
  | "sensory"
  | "endocrine"
  | "integumentary";

export type GradeLevel = 10 | 11 | 12;

export type SystemDef = {
  id: SystemId;
  organIds: OrganId[];
  grade: GradeLevel;
  capsStrand: string;
  accent: string;
  name: string;
  description: string;
  keyConcepts: string[];
};

export type KeyTerm = { term: string; definition: string };

export type LessonDef = {
  id: string;
  grade: GradeLevel;
  systemId: SystemId;
  organIds: OrganId[];
  title: string;
  summary: string;
  objectives: string[];
  keyTerms: KeyTerm[];
};

export type NoteDef = {
  id: string;
  systemId: SystemId;
  grade: GradeLevel;
  topic: string;
  points: string[];
  definitions: KeyTerm[];
};

// ── Systems ─────────────────────────────────────────────────────────────────

export const systems: SystemDef[] = [
  {
    id: "cardiovascular",
    organIds: ["heart"],
    grade: 10,
    capsStrand: "Life processes: Transport systems in mammals",
    accent: "#ee7c6a",
    name: "Cardiovascular System",
    description:
      "The heart pumps blood through a network of arteries, veins, and capillaries, delivering oxygen and nutrients to cells and removing waste products.",
    keyConcepts: [
      "Double circulation: pulmonary loop (heart→lungs→heart) and systemic loop (heart→body→heart)",
      "Structure of the heart: four chambers, valves, and septum",
      "Blood vessels: arteries carry blood away from the heart, veins return it, capillaries allow exchange",
      "Composition and functions of blood: red blood cells, white blood cells, platelets, and plasma",
    ],
  },
  {
    id: "respiratory",
    organIds: ["lungs"],
    grade: 10,
    capsStrand: "Life processes: Gaseous exchange",
    accent: "#dd8f8b",
    name: "Respiratory System",
    description:
      "The lungs exchange oxygen and carbon dioxide between the air and the blood across the thin walls of millions of alveoli.",
    keyConcepts: [
      "Pathway of air: nose/mouth → trachea → bronchi → bronchioles → alveoli",
      "Mechanism of breathing: inhalation (diaphragm contracts, ribs move up) and exhalation (diaphragm relaxes, ribs move down)",
      "Gas exchange at the alveoli: oxygen diffuses into blood, carbon dioxide diffuses out",
      "Surface area of alveoli is enormous and walls are thin to maximise diffusion",
    ],
  },
  {
    id: "digestive",
    organIds: ["liver", "intestine", "pancreas"],
    grade: 10,
    capsStrand: "Life processes: Nutrition and digestion",
    accent: "#b86858",
    name: "Digestive System",
    description:
      "Organs that break down food into absorbable nutrients. The liver produces bile, the pancreas releases enzymes, and the intestine absorbs the products of digestion.",
    keyConcepts: [
      "Mechanical digestion (chewing, churning) and chemical digestion (enzymes)",
      "Enzymes: amylase (carbohydrates), protease (proteins), lipase (fats)",
      "The liver produces bile, which emulsifies fats in the small intestine",
      "Absorption in the small intestine: villi and microvilli increase surface area",
      "The large intestine reabsorbs water and forms faeces",
    ],
  },
  {
    id: "excretory",
    organIds: ["kidneys"],
    grade: 11,
    capsStrand: "Life processes: Excretion",
    accent: "#c96963",
    name: "Excretory System",
    description:
      "The kidneys filter the blood, removing metabolic wastes (urea, excess salts, and water) and regulating the body's fluid and electrolyte balance.",
    keyConcepts: [
      "Structure of the kidney: cortex, medulla, and renal pelvis",
      "The nephron is the functional unit — each kidney has about a million",
      "Urine formation: filtration (Bowman's capsule), reabsorption (tubules), and secretion",
      "Osmoregulation: the kidneys adjust water reabsorption based on the body's needs (ADH)",
    ],
  },
  {
    id: "nervous",
    organIds: ["brain"],
    grade: 12,
    capsStrand: "Response and coordination: Nervous system",
    accent: "#c58696",
    name: "Nervous System",
    description:
      "The brain and nerves coordinate the body's response to internal and external stimuli through electrical impulses transmitted along neurons.",
    keyConcepts: [
      "The neuron: dendrite, cell body, axon, and myelin sheath",
      "A nerve impulse is an electrical signal (action potential) that travels along the axon",
      "The brain: cerebrum (thought, voluntary movement), cerebellum (balance, coordination), medulla (vital reflexes)",
      "The reflex arc: stimulus → receptor → sensory neuron → spinal cord → motor neuron → effector → response",
      "The central nervous system (brain + spinal cord) and peripheral nervous system (nerves)",
    ],
  },
  {
    id: "sensory",
    organIds: ["eyeball"],
    grade: 12,
    capsStrand: "Response and coordination: Receptors and senses",
    accent: "#7294b9",
    name: "Sensory System",
    description:
      "Receptors detect stimuli and convert them into nerve impulses. The eye is a sensory organ that focuses light onto the retina, where photoreceptors convert it into neural signals.",
    keyConcepts: [
      "Structure of the eye: cornea, iris, pupil, lens, retina, optic nerve",
      "Accommodation: the lens changes shape to focus on near or distant objects",
      "Photoreceptors: rods (low light, black and white) and cones (colour, bright light)",
      "Pupil reflex: the iris controls the size of the pupil to regulate light entry",
    ],
  },
  {
    id: "endocrine",
    organIds: ["pancreas"],
    grade: 12,
    capsStrand: "Homeostasis: Endocrine regulation",
    accent: "#c69a5e",
    name: "Endocrine System",
    description:
      "Glands that secrete hormones directly into the blood. The pancreas releases insulin and glucagon to keep blood glucose levels within a narrow, healthy range.",
    keyConcepts: [
      "Hormones are chemical messengers carried in the blood to target organs",
      "The pancreas has two roles: exocrine (digestive enzymes) and endocrine (insulin and glucagon)",
      "Insulin lowers blood glucose (cells take up glucose, liver stores glycogen)",
      "Glucagon raises blood glucose (liver breaks down glycogen into glucose)",
      "Diabetes Type 1 (no insulin produced) and Type 2 (cells resist insulin)",
    ],
  },
  {
    id: "integumentary",
    organIds: ["skin"],
    grade: 12,
    capsStrand: "Homeostasis: Temperature regulation",
    accent: "#c99277",
    name: "Integumentary System",
    description:
      "The skin is the body's largest organ. It protects against pathogens, senses the environment, and regulates body temperature through sweating and blood vessel changes.",
    keyConcepts: [
      "Layers of the skin: epidermis (outer barrier), dermis (blood vessels, nerves, glands), hypodermis (fat, insulation)",
      "Temperature regulation: sweating (evaporation cools the body), vasodilation (more blood to skin → heat loss), vasoconstriction (less blood to skin → conserve heat)",
      "Sweat glands produce sweat; sebaceous glands produce sebum (oily protection)",
      "Skin as a barrier: prevents water loss and blocks pathogens",
    ],
  },
];

export const systemsById = Object.fromEntries(systems.map((s) => [s.id, s])) as Record<SystemId, SystemDef>;

// ── Lessons ─────────────────────────────────────────────────────────────────

export const lessons: LessonDef[] = [
  {
    id: "nutrition-digestive",
    grade: 10,
    systemId: "digestive",
    organIds: ["liver", "intestine", "pancreas"],
    title: "Nutrition & the Digestive System",
    summary:
      "Food is broken down mechanically and chemically into nutrients the body can absorb. Enzymes in the mouth, stomach, and small intestine break large molecules into smaller ones. The liver produces bile to emulsify fats, and the pancreas supplies enzymes. The small intestine's villi absorb nutrients into the bloodstream.",
    objectives: [
      "Distinguish between mechanical and chemical digestion",
      "Name the enzymes involved and what they break down (amylase, protease, lipase)",
      "Explain the role of the liver in producing bile",
      "Describe how villi and microvilli increase the surface area for absorption",
    ],
    keyTerms: [
      { term: "Digestion", definition: "The breakdown of large food molecules into smaller, absorbable ones" },
      { term: "Enzyme", definition: "A biological catalyst that speeds up chemical reactions" },
      { term: "Villi", definition: "Finger-like projections in the small intestine that increase absorption surface" },
      { term: "Bile", definition: "A substance produced by the liver that emulsifies fats" },
    ],
  },
  {
    id: "transport-cardiovascular",
    grade: 10,
    systemId: "cardiovascular",
    organIds: ["heart"],
    title: "Transport in the Human Body",
    summary:
      "The heart is a double pump: the right side sends blood to the lungs to collect oxygen, and the left side pumps oxygenated blood to the whole body. Valves prevent backflow. Arteries carry blood away from the heart, veins return it, and capillaries allow gas and nutrient exchange at the tissues.",
    objectives: [
      "Describe the structure of the heart: four chambers, valves, and septum",
      "Explain double circulation and why it is efficient",
      "Compare arteries, veins, and capillaries in structure and function",
      "Trace the path of blood through the heart and body",
    ],
    keyTerms: [
      { term: "Double circulation", definition: "Blood passes through the heart twice in one complete circuit" },
      { term: "Atrium", definition: "Upper chamber of the heart that receives blood" },
      { term: "Ventricle", definition: "Lower chamber of the heart that pumps blood out" },
      { term: "Valve", definition: "A structure that prevents the backflow of blood" },
    ],
  },
  {
    id: "gaseous-exchange-respiratory",
    grade: 10,
    systemId: "respiratory",
    organIds: ["lungs"],
    title: "Gaseous Exchange & Breathing",
    summary:
      "Air travels through the trachea and bronchi into the lungs, ending in tiny air sacs called alveoli. Oxygen diffuses from the alveoli into the blood, and carbon dioxide moves the other way. Breathing is driven by the diaphragm and intercostal muscles, which change the volume — and pressure — inside the chest.",
    objectives: [
      "Describe the pathway of air from the nose to the alveoli",
      "Explain the mechanism of inhalation and exhalation",
      "Describe how gas exchange occurs at the alveoli",
      "Explain how alveolar structure maximises diffusion (thin walls, large surface area)",
    ],
    keyTerms: [
      { term: "Alveoli", definition: "Tiny air sacs in the lungs where gas exchange takes place" },
      { term: "Diaphragm", definition: "A dome-shaped muscle below the lungs that aids breathing" },
      { term: "Inhalation", definition: "The process of drawing air into the lungs" },
      { term: "Diffusion", definition: "Movement of particles from high concentration to low concentration" },
    ],
  },
  {
    id: "excretion-urinary",
    grade: 11,
    systemId: "excretory",
    organIds: ["kidneys"],
    title: "Excretion & the Urinary System",
    summary:
      "The kidneys filter the blood to remove metabolic wastes — mainly urea, excess salts, and water. Each kidney contains about a million nephrons. Filtration happens in the Bowman's capsule; useful substances are reabsorbed along the tubules; and the remaining waste passes out as urine. The hormone ADH adjusts how much water is reabsorbed.",
    objectives: [
      "Identify the main excretory products and the organs that remove them",
      "Describe the structure of the kidney and its functional unit, the nephron",
      "Explain the three stages of urine formation: filtration, reabsorption, and secretion",
      "Describe the role of ADH in osmoregulation",
    ],
    keyTerms: [
      { term: "Excretion", definition: "The removal of metabolic waste products from the body" },
      { term: "Nephron", definition: "The functional unit of the kidney that filters blood and forms urine" },
      { term: "Filtration", definition: "The process by which small molecules pass from the blood into the Bowman's capsule" },
      { term: "Osmoregulation", definition: "The control of water and salt balance in the body" },
    ],
  },
  {
    id: "nervous-system-brain",
    grade: 12,
    systemId: "nervous",
    organIds: ["brain"],
    title: "The Nervous System & the Brain",
    summary:
      "The nervous system detects stimuli and coordinates responses. Neurons carry electrical impulses. The brain processes information: the cerebrum handles voluntary action and thought, the cerebellum coordinates balance, and the medulla controls vital reflexes like breathing and heart rate. A reflex arc is a rapid, involuntary response that does not require the brain.",
    objectives: [
      "Describe the structure and function of a neuron",
      "Identify the main parts of the brain and their functions",
      "Explain how a nerve impulse is transmitted",
      "Describe the reflex arc and its protective role",
    ],
    keyTerms: [
      { term: "Neuron", definition: "A nerve cell that carries electrical impulses" },
      { term: "Cerebrum", definition: "Largest part of the brain; controls voluntary movement and thought" },
      { term: "Reflex arc", definition: "The pathway of a reflex action through the spinal cord" },
      { term: "Stimulus", definition: "A change in the environment that triggers a response" },
    ],
  },
  {
    id: "eye-vision",
    grade: 12,
    systemId: "sensory",
    organIds: ["eyeball"],
    title: "The Eye & Vision",
    summary:
      "The eye focuses light onto the retina. The cornea does most of the bending; the lens fine-tunes the focus by changing shape (accommodation). The iris adjusts the pupil size to control how much light enters. Photoreceptors in the retina convert light into nerve impulses, which travel along the optic nerve to the brain.",
    objectives: [
      "Label the parts of the eye and state their functions",
      "Explain accommodation for near and distant vision",
      "Describe the pupil reflex in bright and dim light",
      "Distinguish between rods and cones",
    ],
    keyTerms: [
      { term: "Accommodation", definition: "The lens changing shape to focus light on the retina" },
      { term: "Retina", definition: "The light-sensitive layer at the back of the eye" },
      { term: "Rods", definition: "Photoreceptors active in dim light; detect black and white" },
      { term: "Cones", definition: "Photoreceptors active in bright light; detect colour" },
    ],
  },
  {
    id: "blood-sugar-pancreas",
    grade: 12,
    systemId: "endocrine",
    organIds: ["pancreas"],
    title: "Homeostasis: Blood Sugar & the Pancreas",
    summary:
      "Blood glucose must stay within a narrow range. After eating, the pancreas releases insulin, which causes cells to take up glucose and the liver to store it as glycogen — lowering blood sugar. Between meals, the pancreas releases glucagon, which causes the liver to break down glycogen back into glucose — raising blood sugar. This is a negative feedback loop.",
    objectives: [
      "Define homeostasis and negative feedback",
      "Describe the role of insulin in lowering blood glucose",
      "Describe the role of glucagon in raising blood glucose",
      "Distinguish between Type 1 and Type 2 diabetes",
    ],
    keyTerms: [
      { term: "Homeostasis", definition: "The maintenance of a constant internal environment" },
      { term: "Insulin", definition: "Hormone that lowers blood glucose" },
      { term: "Glycogen", definition: "Stored form of glucose in the liver and muscles" },
      { term: "Negative feedback", definition: "A mechanism that reverses a change to restore balance" },
    ],
  },
  {
    id: "temperature-skin",
    grade: 12,
    systemId: "integumentary",
    organIds: ["skin"],
    title: "Homeostasis: Temperature & the Skin",
    summary:
      "The skin helps keep body temperature near 37 °C. When you are hot, sweat glands produce sweat (evaporation cools the skin) and blood vessels in the dermis dilate (more blood near the surface → more heat lost). When you are cold, you sweat less and blood vessels constrict (less blood near the surface → less heat lost). This is another negative feedback loop.",
    objectives: [
      "Describe the layers of the skin and their functions",
      "Explain vasodilation and vasoconstriction in temperature regulation",
      "Describe the role of sweating in cooling the body",
      "Explain how the skin participates in homeostasis",
    ],
    keyTerms: [
      { term: "Vasodilation", definition: "Widening of blood vessels in the skin to increase heat loss" },
      { term: "Vasoconstriction", definition: "Narrowing of blood vessels in the skin to conserve heat" },
      { term: "Epidermis", definition: "The outermost protective layer of the skin" },
      { term: "Dermis", definition: "The middle layer containing blood vessels, nerves, and glands" },
    ],
  },
  {
    id: "homeostasis-overview",
    grade: 12,
    systemId: "endocrine",
    organIds: ["pancreas", "skin", "kidneys"],
    title: "Homeostasis: Bringing It Together",
    summary:
      "Homeostasis keeps the internal environment constant despite external changes. Three key examples: the pancreas regulates blood glucose (insulin/glucagon), the skin regulates body temperature (sweating, vasodilation/vasoconstriction), and the kidneys regulate water balance (ADH). All three work by negative feedback — a change is detected, and the response reverses it.",
    objectives: [
      "Define homeostasis and explain its importance",
      "Give three examples of homeostasis in the human body",
      "Explain how negative feedback maintains balance",
      "Connect blood glucose, temperature, and water regulation to the organs involved",
    ],
    keyTerms: [
      { term: "Homeostasis", definition: "Maintaining a constant internal environment" },
      { term: "Negative feedback", definition: "A control mechanism that reverses a deviation from the set point" },
      { term: "Set point", definition: "The normal value that a regulated variable is kept near" },
      { term: "Effector", definition: "The organ or gland that carries out the corrective response" },
    ],
  },
];

// ── Notes (revision summaries) ──────────────────────────────────────────────

export const notes: NoteDef[] = [
  {
    id: "notes-cardiovascular",
    systemId: "cardiovascular",
    grade: 10,
    topic: "Cardiovascular System",
    points: [
      "The heart has four chambers: left and right atria (receive blood) and left and right ventricles (pump blood out)",
      "The septum prevents oxygenated and deoxygenated blood from mixing",
      "Valves (tricuspid, bicuspid/mitral, semilunar) prevent backflow of blood",
      "Double circulation: pulmonary circuit (heart → lungs → heart) and systemic circuit (heart → body → heart)",
      "Arteries: thick walls, carry blood away from the heart under high pressure",
      "Veins: thinner walls, have valves, carry blood back to the heart under low pressure",
      "Capillaries: one cell thick, site of gas and nutrient exchange between blood and tissues",
      "Blood: red blood cells (carry O₂), white blood cells (fight infection), platelets (clotting), plasma (transports dissolved substances)",
    ],
    definitions: [
      { term: "Systole", definition: "Contraction phase of the heart" },
      { term: "Diastole", definition: "Relaxation phase of the heart" },
      { term: "Aorta", definition: "The largest artery, carries oxygenated blood from the left ventricle" },
      { term: "Pulmonary artery", definition: "Carries deoxygenated blood from the heart to the lungs" },
    ],
  },
  {
    id: "notes-respiratory",
    systemId: "respiratory",
    grade: 10,
    topic: "Respiratory System",
    points: [
      "Air pathway: nasal cavity → trachea → bronchi → bronchioles → alveoli",
      "The trachea is kept open by rings of cartilage",
      "Gas exchange occurs in the alveoli — oxygen diffuses into the blood, carbon dioxide diffuses out",
      "Alveoli have thin walls (one cell), large surface area, and are surrounded by many capillaries",
      "Inhalation: diaphragm contracts (flattens), intercostal muscles contract (ribs move up), volume increases, pressure drops, air flows in",
      "Exhalation: diaphragm relaxes (domes up), intercostal muscles relax (ribs move down), volume decreases, pressure rises, air flows out",
      "Breathing rate increases during exercise to supply more oxygen and remove more carbon dioxide",
    ],
    definitions: [
      { term: "Alveolus", definition: "A single air sac where gas exchange takes place" },
      { term: "Trachea", definition: "The windpipe; carries air to the bronchi" },
      { term: "Diaphragm", definition: "The muscle that separates the chest from the abdomen and drives breathing" },
      { term: "Gaseous exchange", definition: "The swapping of oxygen and carbon dioxide between the air and blood" },
    ],
  },
  {
    id: "notes-digestive",
    systemId: "digestive",
    grade: 10,
    topic: "Digestive System",
    points: [
      "Digestion can be mechanical (chewing, churning) or chemical (enzymes breaking bonds)",
      "Amylase breaks down starch → simple sugars (mouth and small intestine)",
      "Protease breaks down proteins → amino acids (stomach and small intestine)",
      "Lipase breaks down fats → fatty acids and glycerol (small intestine)",
      "The liver produces bile, stored in the gall bladder, released into the small intestine to emulsify fats",
      "Bile is not an enzyme — it physically breaks fat droplets into smaller ones, increasing surface area for lipase",
      "Villi and microvilli in the small intestine greatly increase the surface area for absorption",
      "The large intestine absorbs water and forms faeces from undigested material",
    ],
    definitions: [
      { term: "Enzyme", definition: "A biological catalyst that speeds up digestion without being used up" },
      { term: "Bile", definition: "A liver secretion that emulsifies fats (not an enzyme)" },
      { term: "Villi", definition: "Tiny finger-like projections that line the small intestine" },
      { term: "Absorption", definition: "The movement of digested nutrients into the bloodstream" },
    ],
  },
  {
    id: "notes-excretory",
    systemId: "excretory",
    grade: 11,
    topic: "Excretory System",
    points: [
      "Excretion is the removal of metabolic waste — urea, excess salts, and water",
      "The kidneys are the main excretory organs; they filter blood and produce urine",
      "Each kidney has three regions: cortex (outer), medulla (inner), and renal pelvis (where urine collects)",
      "The nephron is the functional unit: Bowman's capsule, proximal convoluted tubule, loop of Henle, distal convoluted tubule, collecting duct",
      "Filtration: blood pressure forces water, salts, urea, and glucose from the glomerulus into the Bowman's capsule",
      "Reabsorption: useful substances (glucose, most water, some salts) are returned to the blood along the tubules",
      "Secretion: extra wastes are actively pumped from the blood into the tubule",
      "ADH (anti-diuretic hormone) increases water reabsorption when the body is dehydrated",
    ],
    definitions: [
      { term: "Nephron", definition: "The filtering unit of the kidney" },
      { term: "Glomerulus", definition: "A knot of capillaries where filtration occurs" },
      { term: "Reabsorption", definition: "Returning useful substances from the filtrate back to the blood" },
      { term: "ADH", definition: "Hormone that increases water reabsorption in the kidneys" },
    ],
  },
  {
    id: "notes-nervous",
    systemId: "nervous",
    grade: 12,
    topic: "Nervous System",
    points: [
      "The nervous system has two parts: central (brain + spinal cord) and peripheral (nerves)",
      "A neuron has three parts: dendrites (receive), cell body (nucleus), axon (carries impulse away)",
      "The myelin sheath insulates the axon and speeds up the impulse",
      "A synapse is the gap between two neurons; the impulse crosses it using neurotransmitters",
      "Cerebrum: largest part, controls voluntary movement, thought, memory, senses",
      "Cerebellum: coordinates balance and smooth movement",
      "Medulla oblongata: controls involuntary actions (heart rate, breathing, blood pressure)",
      "Reflex arc: stimulus → receptor → sensory neuron → spinal cord → motor neuron → effector → response",
      "A reflex is rapid and involuntary — it protects the body from harm",
    ],
    definitions: [
      { term: "Neuron", definition: "A nerve cell that transmits electrical impulses" },
      { term: "Synapse", definition: "The gap between two neurons, crossed by neurotransmitters" },
      { term: "Reflex", definition: "A rapid, involuntary response to a stimulus" },
      { term: "Myelin sheath", definition: "An insulating layer around the axon that speeds the impulse" },
    ],
  },
  {
    id: "notes-sensory",
    systemId: "sensory",
    grade: 12,
    topic: "The Eye & Vision",
    points: [
      "Cornea: clear front layer that does most of the light bending (refraction)",
      "Iris: coloured ring of muscle that controls pupil size",
      "Pupil: the hole that lets light into the eye",
      "Lens: focuses light onto the retina by changing shape (accommodation)",
      "Retina: light-sensitive layer at the back of the eye, contains photoreceptors",
      "Accommodation for near objects: ciliary muscles contract, lens becomes thicker/rounder",
      "Accommodation for distant objects: ciliary muscles relax, lens becomes thinner/flatter",
      "Rods: work in dim light, detect black and white, more numerous",
      "Cones: work in bright light, detect colour, concentrated in the fovea",
      "Optic nerve: carries impulses from the retina to the brain",
      "Pupil reflex: bright light → pupil constricts; dim light → pupil dilates",
    ],
    definitions: [
      { term: "Accommodation", definition: "The lens changing shape to focus on near or distant objects" },
      { term: "Retina", definition: "The light-sensitive layer containing rods and cones" },
      { term: "Fovea", definition: "Area of the retina with the highest concentration of cones" },
      { term: "Blind spot", definition: "Where the optic nerve leaves the eye; no photoreceptors" },
    ],
  },
  {
    id: "notes-endocrine",
    systemId: "endocrine",
    grade: 12,
    topic: "Blood Sugar Regulation",
    points: [
      "Homeostasis: maintaining a constant internal environment despite external changes",
      "Blood glucose is regulated by the pancreas, which senses glucose levels",
      "High blood glucose → pancreas releases insulin → cells take up glucose, liver stores glycogen → blood glucose drops",
      "Low blood glucose → pancreas releases glucagon → liver breaks down glycogen → blood glucose rises",
      "This is a negative feedback loop: the response reverses the original change",
      "Type 1 diabetes: the pancreas produces no insulin (treated with insulin injections)",
      "Type 2 diabetes: cells do not respond properly to insulin (managed with diet, exercise, medication)",
    ],
    definitions: [
      { term: "Insulin", definition: "Hormone released when blood glucose is high; lowers it" },
      { term: "Glucagon", definition: "Hormone released when blood glucose is low; raises it" },
      { term: "Glycogen", definition: "The storage form of glucose in the liver and muscles" },
      { term: "Diabetes", definition: "A condition where blood glucose is not properly regulated" },
    ],
  },
  {
    id: "notes-integumentary",
    systemId: "integumentary",
    grade: 12,
    topic: "Skin & Temperature Regulation",
    points: [
      "The skin has three layers: epidermis (outer barrier), dermis (blood vessels, nerves, glands), hypodermis (fat, insulation)",
      "Body temperature is maintained at about 37 °C",
      "Too hot: sweat glands produce sweat → evaporation cools the skin",
      "Too hot: blood vessels in the dermis dilate (vasodilation) → more blood near the surface → more heat radiated away",
      "Too cold: sweating stops → less evaporative cooling",
      "Too cold: blood vessels constrict (vasoconstriction) → less blood near the surface → less heat lost",
      "Too cold: shivering generates heat through muscle contractions",
      "Temperature regulation is controlled by the hypothalamus in the brain",
    ],
    definitions: [
      { term: "Vasodilation", definition: "Widening of skin blood vessels to lose more heat" },
      { term: "Vasoconstriction", definition: "Narrowing of skin blood vessels to conserve heat" },
      { term: "Hypothalamus", definition: "The part of the brain that regulates body temperature" },
      { term: "Melanin", definition: "The pigment that gives skin its colour and protects against UV" },
    ],
  },
  {
    id: "notes-homeostasis-overview",
    systemId: "endocrine",
    grade: 12,
    topic: "Homeostasis Overview",
    points: [
      "Homeostasis = maintaining a constant internal environment",
      "The body regulates: blood glucose (pancreas), body temperature (skin and hypothalamus), water balance (kidneys and ADH)",
      "All homeostatic mechanisms use negative feedback: a change is detected → a corrective response reverses it → the system returns to the set point",
      "Receptor: detects the change (e.g. pancreas cells detect glucose, thermoreceptors in skin detect temperature)",
      "Control centre: processes the signal (e.g. hypothalamus for temperature, pancreas for glucose)",
      "Effector: carries out the response (e.g. muscles shiver, sweat glands produce sweat, liver releases glucose)",
      "When one variable changes, multiple systems often work together to restore balance",
    ],
    definitions: [
      { term: "Homeostasis", definition: "The maintenance of a constant internal environment" },
      { term: "Negative feedback", definition: "A mechanism that reverses a change to return to the set point" },
      { term: "Set point", definition: "The normal value that a variable is maintained around" },
      { term: "Effector", definition: "The organ that carries out the corrective response" },
    ],
  },
];
