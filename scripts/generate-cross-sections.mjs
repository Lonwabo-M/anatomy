#!/usr/bin/env node
/**
 * Pre-generates internal 3D structure data for every organ by calling the
 * OpenRouter Oxalpha model. Run once (or to regenerate):
 *
 *   docker compose -f docker-compose.base44.yml exec -T web node scripts/generate-cross-sections.mjs
 *
 * Output: app/lib/cross-section-data.ts
 */

import { writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_FILE = join(__dirname, "..", "app", "lib", "cross-section-data.ts");

const API_KEY = process.env.OPENROUTER_API_KEY;
if (!API_KEY) {
  console.error("OPENROUTER_API_KEY is not set");
  process.exit(1);
}

// ── Organ metadata (mirrors app/lib/anatomy-data.ts) ──────────────────────

const ORGANS = [
  {
    id: "heart",
    name: "Heart",
    scientificName: "Cor",
    system: "Cardiovascular",
    hotspots: [
      { id: "aorta", position: [-0.35, 1.65, 0.55] },
      { id: "left-atrium", position: [0.82, 0.65, 0.5] },
      { id: "right-atrium", position: [-0.9, 0.35, 0.55] },
      { id: "left-ventricle", position: [0.7, -0.75, 0.65] },
      { id: "right-ventricle", position: [-0.65, -0.68, 0.66] },
      { id: "mitral", position: [0.18, -1.35, 0.48] },
    ],
  },
  {
    id: "brain",
    name: "Brain",
    scientificName: "Encephalon",
    system: "Nervous",
    hotspots: [
      { id: "frontal", position: [-0.7, 0.65, 0.8] },
      { id: "parietal", position: [0.15, 1.1, 0.65] },
      { id: "temporal", position: [0.75, -0.1, 0.82] },
      { id: "cerebellum", position: [0.72, -0.9, 0.55] },
    ],
  },
  {
    id: "lungs",
    name: "Lungs",
    scientificName: "Pulmones",
    system: "Respiratory",
    hotspots: [
      { id: "trachea", position: [0, 1.6, 0.2] },
      { id: "right-lung", position: [-1.2, 0.1, 0.7] },
      { id: "left-lung", position: [1.2, 0.1, 0.7] },
      { id: "bronchus", position: [-0.03, 0.3, 0.35] },
      { id: "base", position: [-1.14, -1.2, 1] },
    ],
  },
  {
    id: "liver",
    name: "Liver",
    scientificName: "Hepar",
    system: "Digestive",
    hotspots: [
      { id: "right-lobe", position: [-0.75, 0.35, 0.75] },
      { id: "left-lobe", position: [0.85, 0.25, 0.75] },
      { id: "portal", position: [0.1, -0.3, 0.82] },
    ],
  },
  {
    id: "kidneys",
    name: "Kidneys",
    scientificName: "Renes",
    system: "Excretory",
    hotspots: [
      { id: "cortex", position: [-0.9, 0.55, 0.7] },
      { id: "medulla", position: [0.85, 0.2, 0.7] },
      { id: "ureter", position: [0.4, -1.1, 0.5] },
    ],
  },
  {
    id: "eyeball",
    name: "Eye",
    scientificName: "Oculus",
    system: "Sensory",
    hotspots: [
      { id: "cornea", position: [-0.94, 0.05, 1.47] },
      { id: "iris", position: [-1.22, -0.53, 1.15] },
      { id: "optic", position: [1.61, -0.18, 0.54] },
    ],
  },
  {
    id: "intestine",
    name: "Intestine",
    scientificName: "Intestinum",
    system: "Digestive",
    hotspots: [
      { id: "duodenum", position: [0.6, 0.8, 0.75] },
      { id: "jejunum", position: [-0.45, 0.1, 0.82] },
      { id: "colon", position: [0.75, -0.55, 0.72] },
    ],
  },
  {
    id: "pancreas",
    name: "Pancreas",
    scientificName: "Pancreas",
    system: "Endocrine",
    hotspots: [
      { id: "head", position: [-1.32, -0.36, 0.55] },
      { id: "body", position: [0.05, 0.25, 0.45] },
      { id: "tail", position: [1.55, 0.3, 0.35] },
      { id: "duct", position: [-0.61, 0.39, 0.5] },
    ],
  },
  {
    id: "skin",
    name: "Skin",
    scientificName: "Integumentum",
    system: "Integumentary",
    hotspots: [
      { id: "epidermis", position: [-0.05, 0.88, 1.4] },
      { id: "dermis", position: [0.29, 0.05, 1.4] },
      { id: "hypodermis", position: [-0.39, -1.15, 1.4] },
      { id: "follicle", position: [0.89, -0.44, 1.4] },
    ],
  },
];

// ── Prompt ──────────────────────────────────────────────────────────────────

function buildPrompt(organ) {
  const hotspotLines = organ.hotspots
    .map((h) => `  ${h.id}: [${h.position.join(", ")}]`)
    .join("\n");

  return `You are an expert anatomy educator for the South African CAPS Life Sciences curriculum (Grades 10-12).

Generate the INTERNAL anatomical structures of the ${organ.name} (${organ.scientificName}) as 3D primitive shapes. These structures will be rendered inside a 3D model and revealed when the organ is cross-sectioned (cut in half with a clipping plane). Keep everything at a Grade 10-12 Life Sciences level — only include structures a South African high school student needs to know.

COORDINATE SYSTEM:
- The organ is centered at the origin (0, 0, 0)
- The organ's maximum dimension spans about 3.8 units
- X axis = left (-) to right (+)
- Y axis = down (-) to up (+)
- Z axis = back (-) to front (+)
- The model's "front" faces positive Z

Existing surface landmarks (hotspots) for reference — these are on the OUTER surface:
${hotspotLines}

Generate 6-10 internal structures. Each structure must be a JSON object with these exact fields:
{
  "type": "sphere" | "cylinder" | "cone" | "torus",
  "position": [x, y, z],           // center of the structure in the coordinate space above
  "rotation": [rx, ry, rz],        // rotation in RADIANS; use [0,0,0] if not needed
  "radius": number,                // sphere: radius; cylinder/cone: base radius; torus: major radius
  "height": number,                // cylinder/cone: height; torus: tube (minor) radius; sphere: ignored (use 0)
  "color": "#hexcolor",            // a distinct hex color for each structure
  "name": "Anatomical name",       // short name
  "description": "Brief explanation" // one sentence, CAPS level
}

Guidelines:
- Place structures INSIDE the organ (closer to center than the hotspots)
- Use sizes proportional to the real anatomy (a ventricle is large, a valve is small)
- Use warm reds/pinks for muscular/blood structures, blues for vessels, yellows for nerves/fat, greens for glands
- Make sure structures don't overlap excessively
- For the ${organ.system} system specifically, include the key internal features from the CAPS curriculum

Return ONLY a valid JSON array of structure objects. No markdown, no explanation, just the array.`;
}

// ── API call ────────────────────────────────────────────────────────────────

async function generateStructures(organ) {
  const prompt = buildPrompt(organ);
  console.log(`Generating: ${organ.name} (${organ.id})...`);

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "stealth/ox-alpha",
      messages: [{ role: "user", content: prompt }],
      reasoning: { enabled: true },
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`API error ${response.status} for ${organ.id}: ${text}`);
  }

  const result = await response.json();
  const content = result.choices?.[0]?.message?.content;
  if (!content) throw new Error(`No content in response for ${organ.id}`);

  // The model may wrap JSON in markdown or include extra text — extract the array.
  const jsonMatch = content.match(/\[[\s\S]*\]/);
  if (!jsonMatch) throw new Error(`No JSON array found in response for ${organ.id}`);

  let structures;
  try {
    structures = JSON.parse(jsonMatch[0]);
  } catch (e) {
    throw new Error(`Invalid JSON for ${organ.id}: ${e.message}`);
  }

  if (!Array.isArray(structures) || structures.length === 0) {
    throw new Error(`Empty or non-array response for ${organ.id}`);
  }

  // Validate and normalize each structure
  const valid = structures.filter((s) => s.type && s.position && Array.isArray(s.position)).map((s) => ({
    type: s.type,
    position: s.position,
    rotation: s.rotation || [0, 0, 0],
    radius: s.radius || 0.3,
    height: s.height || 0,
    color: s.color || "#cc6666",
    name: s.name || "Structure",
    description: s.description || "",
  }));

  console.log(`  ✓ ${valid.length} structures generated`);
  return valid;
}

// ── Main ────────────────────────────────────────────────────────────────────

async function main() {
  console.log("Generating cross-section data for all organs...\n");

  const results = {};

  for (const organ of ORGANS) {
    let attempts = 0;
    let structures;
    while (attempts < 3) {
      try {
        structures = await generateStructures(organ);
        break;
      } catch (e) {
        attempts++;
        console.error(`  Attempt ${attempts} failed: ${e.message}`);
        if (attempts >= 3) {
          console.error(`  ✗ Using empty structures for ${organ.id}`);
          structures = [];
        }
        await new Promise((r) => setTimeout(r, 2000));
      }
    }
    results[organ.id] = structures;
    // Small delay to avoid rate limiting
    await new Promise((r) => setTimeout(r, 1000));
  }

  // Write the TypeScript file
  const tsContent = `// AUTO-GENERATED by scripts/generate-cross-sections.mjs
// Do not edit manually — re-run the script to regenerate.
// Internal 3D structures for each organ, generated by the Oxalpha model via OpenRouter.
// These are revealed when the cross-section tool is activated.

import type { InternalStructure } from "./three/internal-structures";

export const crossSectionData: Record<string, InternalStructure[]> = ${JSON.stringify(results, null, 2)};

export function getInternalStructures(organId: string): InternalStructure[] {
  return crossSectionData[organId] ?? [];
}
`;

  writeFileSync(OUT_FILE, tsContent, "utf-8");
  console.log(`\n✓ Written to ${OUT_FILE}`);
  console.log("Done!");
}

main().catch((e) => {
  console.error("Fatal error:", e);
  process.exit(1);
});
