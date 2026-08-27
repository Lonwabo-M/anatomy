#!/usr/bin/env node
/**
 * Generates internal anatomy GLB models for every organ using the Tripo
 * text-to-3D API. Run once (or to regenerate):
 *
 *   docker compose -f docker-compose.base44.yml exec -T web node scripts/generate-internal-models.mjs
 *
 * Output: public/models/internal/<organId>-internal.glb
 */

import { mkdirSync, writeFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "public", "models", "internal");

const API_KEY = process.env.TRIPO_API_KEY;
if (!API_KEY) {
  console.error("TRIPO_API_KEY is not set");
  process.exit(1);
}

const BASE_URL = "https://openapi.tripo3d.ai/v3";

const ORGANS = [
  {
    id: "heart",
    prompt: "Anatomical cross-section of a human heart interior showing four chambers: left and right atria, left and right ventricles, the interventricular septum, and cardiac valves (mitral, tricuspid, aortic, pulmonary). Realistic medical anatomy 3D model, red muscular tissue, blue vessels, cut-away view showing internal structures only, no outer shell.",
  },
  {
    id: "brain",
    prompt: "Anatomical medial sagittal cross-section of a human brain interior showing cerebrum cortex, cerebellum, brainstem, thalamus, corpus callosum, and lateral ventricles. Realistic medical anatomy 3D model, pink and gray brain tissue, cut-away view showing internal structures only, no outer skull.",
  },
  {
    id: "lungs",
    prompt: "Anatomical cross-section of human lungs interior showing the branching bronchial tree, bronchioles, and alveolar sacs. Realistic medical anatomy 3D model, pink respiratory tissue, cut-away view showing internal airway structures only.",
  },
  {
    id: "liver",
    prompt: "Anatomical cross-section of a human liver interior showing hepatic lobules, portal triads with portal veins and hepatic arteries, bile ducts, and central hepatic veins. Realistic medical anatomy 3D model, reddish-brown liver tissue, cut-away view showing internal structures only.",
  },
  {
    id: "kidneys",
    prompt: "Anatomical longitudinal cross-section of a human kidney interior showing renal cortex, renal medulla with pyramids, renal pelvis, calyces, and nephron tubules. Realistic medical anatomy 3D model, reddish-brown kidney tissue, cut-away view showing internal structures only.",
  },
  {
    id: "eyeball",
    prompt: "Anatomical cross-section of a human eye interior showing the lens, vitreous humor, retina, choroid, sclera, iris, ciliary body, and optic nerve. Realistic medical anatomy 3D model, realistic tissue colors, cut-away view showing internal structures only, no outer shell.",
  },
  {
    id: "intestine",
    prompt: "Anatomical cross-section of a human intestine wall showing layers: mucosa with villi, submucosa, muscularis externa with circular and longitudinal muscle, and serosa. Realistic medical anatomy 3D model, pink intestinal tissue, cut-away view showing internal wall layers only.",
  },
  {
    id: "pancreas",
    prompt: "Anatomical cross-section of a human pancreas interior showing islets of Langerhans, acinar cells, and the main pancreatic duct. Realistic medical anatomy 3D model, tan and pink pancreatic tissue, cut-away view showing internal structures only.",
  },
  {
    id: "skin",
    prompt: "Anatomical cross-section of human skin layers showing epidermis, dermis, hypodermis, hair follicle, sweat gland, sebaceous gland, blood vessels, and nerve endings. Realistic medical anatomy 3D model, skin tone and pink tissue colors, cross-section view showing all layers.",
  },
];

async function createTask(organ) {
  const response = await fetch(`${BASE_URL}/generation/text-to-model`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      prompt: organ.prompt,
      model: "v3.1-20260211",
      face_limit: 50000,
      texture: true,
      pbr: true,
      texture_quality: "standard",
      negative_prompt: "blurry, low quality, broken mesh, outer shell, external surface, background, standalone object",
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Create task failed ${response.status}: ${text}`);
  }

  const result = await response.json();
  if (result.code !== 0) {
    throw new Error(`API error: ${JSON.stringify(result)}`);
  }
  return result.data.task_id;
}

async function pollTask(taskId, organId) {
  const maxAttempts = 90; // ~3 minutes max per organ
  for (let i = 0; i < maxAttempts; i++) {
    await new Promise((r) => setTimeout(r, 2000));

    const response = await fetch(`${BASE_URL}/tasks/${taskId}`, {
      headers: { Authorization: `Bearer ${API_KEY}` },
    });

    if (!response.ok) continue;
    const result = await response.json();
    if (result.code !== 0) continue;

    const task = result.data;
    if (task.status === "success") {
      return task.output?.model_url;
    }
    if (["failed", "cancelled", "banned"].includes(task.status)) {
      throw new Error(`Task ${task.status} for ${organId}`);
    }
    process.stdout.write(`\r  ${task.status} ${task.progress || 0}%`);
  }
  throw new Error(`Timeout for ${organId}`);
}

async function downloadModel(url, path) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Download failed: ${response.status}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  writeFileSync(path, buffer);
  return buffer.length;
}

async function generateOrgan(organ) {
  console.log(`\nGenerating: ${organ.id}...`);
  console.log(`  Prompt: ${organ.prompt.substring(0, 80)}...`);

  const taskId = await createTask(organ);
  console.log(`  Task ID: ${taskId}`);

  const modelUrl = await pollTask(taskId, organ.id);
  if (!modelUrl) throw new Error(`No model URL for ${organ.id}`);
  console.log(`\n  ✓ Model ready`);

  const outPath = join(OUT_DIR, `${organ.id}-internal.glb`);
  const size = await downloadModel(modelUrl, outPath);
  console.log(`  ✓ Downloaded ${(size / 1024 / 1024).toFixed(1)} MB → ${outPath}`);
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  console.log(`Output dir: ${OUT_DIR}`);
  console.log(`Generating internal anatomy models for ${ORGANS.length} organs...\n`);

  for (const organ of ORGANS) {
    try {
      await generateOrgan(organ);
    } catch (e) {
      console.error(`\n  ✗ ${organ.id}: ${e.message}`);
    }
    // Brief delay between organs
    await new Promise((r) => setTimeout(r, 2000));
  }

  console.log("\nDone!");
}

main().catch((e) => {
  console.error("Fatal:", e);
  process.exit(1);
});
