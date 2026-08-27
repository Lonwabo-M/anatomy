import type { OrganId } from "./anatomy-data";

// ── Shared types for the CAPS Life Sciences curriculum ──────────────────────
// Structure (IDs, organ refs, grades) lives here. Content (lessons, notes) is
// split into curriculum-lessons.ts and curriculum-notes.ts for maintainability.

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

export type LessonSection = {
  heading: string;
  content: string[];
  diagram?: string;
  diagramCaption?: string;
};

export type ExamQuestion = {
  question: string;
  marks: number;
  answer: string;
  type: "multiple-choice" | "short" | "long";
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

// ── Re-export lessons and notes from split files ────────────────────────────
export { lessons, type LessonDef } from "./curriculum-lessons";
export { notes, type NoteDef } from "./curriculum-notes";
