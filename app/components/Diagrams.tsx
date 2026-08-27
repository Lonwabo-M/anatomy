"use client";

import { useState } from "react";

// ── Labeled 2D anatomy diagrams for the learning platform ──────────────────
// Each diagram is a simplified, textbook-style labeled cross-section rendered
// as inline SVG. Clear, educational, and printable.

type DiagramProps = { className?: string };

function Label({ x, y, text, dx = 0, dy = 0, fill = "#5a4a3e", fontSize = 11, fontWeight = "500" }: {
  x: number; y: number; text: string; dx?: number; dy?: number; fill?: string; fontSize?: number; fontWeight?: string;
}) {
  return (
    <text x={x + dx} y={y + dy} className="diagram-label" fontSize={fontSize} fontWeight={fontWeight} fill={fill}>
      {text}
    </text>
  );
}

function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#9a8a7e" strokeWidth="1" />;
}

// ── Heart internal structure ───────────────────────────────────────────────
function HeartDiagram({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 420 320" className={className} role="img" aria-label="Internal structure of the heart">
      <rect width="420" height="320" fill="#faf6f0" rx="8" />
      {/* Vessels */}
      <path d="M140 20 L140 80" stroke="#3a7db3" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M260 20 L260 80" stroke="#c44a3a" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M200 15 L200 75" stroke="#c44a3a" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M100 25 L100 85" stroke="#3a7db3" strokeWidth="8" fill="none" strokeLinecap="round" />
      {/* Heart body */}
      <path d="M80 80 Q60 80 60 110 Q60 160 120 200 Q160 230 200 250 Q240 230 280 200 Q340 160 340 110 Q340 80 320 80 Z"
        fill="#e8d5d0" stroke="#b08070" strokeWidth="2" />
      {/* Septum */}
      <line x1="200" y1="80" x2="200" y2="240" stroke="#b08070" strokeWidth="2.5" />
      {/* Chambers */}
      <path d="M68 90 Q62 120 90 145 L190 145 L190 90 Z" fill="#9bc4e0" opacity="0.5" />
      <path d="M210 90 L210 145 L310 145 Q338 120 332 90 Z" fill="#f0b8b0" opacity="0.5" />
      <path d="M90 160 L190 160 L190 235 Q160 220 130 200 Q95 185 90 160 Z" fill="#5a9cc4" opacity="0.6" />
      <path d="M210 160 L310 160 Q325 185 295 205 Q255 225 210 235 Z" fill="#d97060" opacity="0.6" />
      {/* Valves */}
      <line x1="100" y1="152" x2="180" y2="152" stroke="#8a6050" strokeWidth="3" />
      <line x1="220" y1="152" x2="300" y2="152" stroke="#8a6050" strokeWidth="3" />
      {/* Labels */}
      <Leader x1={100} y1={25} x2={100} y2={85} />
      <Label x={48} y={20} text="Vena cava" />
      <Label x={118} y={20} text="Pulmonary artery" />
      <Leader x1={140} y1={25} x2={140} y2={80} />
      <Label x={200} y={18} text="Aorta" />
      <Leader x1={200} y1={20} x2={200} y2={75} />
      <Label x={258} y={20} text="Pulmonary vein" />
      <Leader x1={260} y1={25} x2={260} y2={80} />
      <Label x={62} y={105} text="Right atrium" fill="#2a6d9a" />
      <Label x={245} y={105} text="Left atrium" fill="#c44a3a" />
      <Label x={95} y={195} text="Right ventricle" fill="#2a6d9a" />
      <Label x={232} y={195} text="Left ventricle" fill="#c44a3a" />
      <Label x={165} y={170} text="Septum" />
      <Label x={120} y={170} text="Tricuspid" dx={-5} />
      <Label x={250} y={170} text="Mitral" />
    </svg>
  );
}

// ── Brain sagittal section ──────────────────────────────────────────────────
function BrainDiagram({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 420 300" className={className} role="img" aria-label="Sagittal section of the brain">
      <rect width="420" height="300" fill="#faf6f0" rx="8" />
      <path d="M60 100 Q40 60 80 40 Q140 20 200 30 Q280 35 320 70 Q360 100 350 140 Q360 160 330 175 L280 175 Q260 180 240 170 L200 175 Q180 185 160 175 L120 180 Q80 175 70 150 Q55 130 60 100 Z"
        fill="#f0d8d0" stroke="#a07060" strokeWidth="2" />
      {/* Cerebellum */}
      <path d="M260 180 Q290 180 310 200 Q320 215 305 230 Q285 240 265 225 Q255 210 260 180 Z"
        fill="#d0b8a8" stroke="#a07060" strokeWidth="1.5" />
      {/* Medulla */}
      <path d="M250 225 Q260 250 270 270 L290 270 Q280 245 275 225 Z"
        fill="#c0a090" stroke="#a07060" strokeWidth="1.5" />
      {/* Spinal cord */}
      <line x1="280" y1="265" x2="320" y2="285" stroke="#a07060" strokeWidth="5" strokeLinecap="round" />
      {/* Folds on cerebrum */}
      <path d="M100 60 Q120 50 140 60 M160 45 Q180 35 200 45 M220 40 Q240 30 260 45 M280 55 Q300 50 310 65"
        stroke="#c09888" strokeWidth="1.5" fill="none" />
      {/* Labels */}
      <Label x={130} y={80} text="Cerebrum" fill="#7a4a3a" fontSize="13" fontWeight="600" />
      <Leader x1={180} y1={85} x2={180} y2={55} />
      <Label x={265} y={200} text="Cerebellum" fill="#7a4a3a" />
      <Leader x1={280} y1={200} x2={285} y2={195} />
      <Label x={245} y={255} text="Medulla" fill="#7a4a3a" />
      <Leader x1={265} y1={250} x2={260} y2={240} />
      <Label x={300} y={280} text="Spinal cord" fill="#7a4a3a" fontSize="10" />
      <Leader x1={310} y1={275} x2={300} y2={270} />
    </svg>
  );
}

// ── Eye cross-section ───────────────────────────────────────────────────────
function EyeDiagram({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 420 280" className={className} role="img" aria-label="Cross-section of the eye">
      <rect width="420" height="280" fill="#faf6f0" rx="8" />
      {/* Sclera (outer) */}
      <circle cx="210" cy="140" r="100" fill="#fef0ec" stroke="#c09080" strokeWidth="2.5" />
      {/* Cornea */}
      <path d="M210 40 Q260 45 275 75 Q260 70 250 80 Q240 60 210 55 Z" fill="#d0e8f0" stroke="#a0b8c8" strokeWidth="1.5" opacity="0.7" />
      {/* Anterior chamber */}
      <path d="M210 55 Q250 60 255 85 L210 100 Z" fill="#c0d8e8" opacity="0.3" />
      {/* Iris */}
      <path d="M205 95 Q210 100 215 95 L215 110 Q210 115 205 110 Z" fill="#8a6040" stroke="#5a4030" strokeWidth="1" />
      {/* Pupil */}
      <circle cx="210" cy="105" r="6" fill="#1a1010" />
      {/* Lens */}
      <ellipse cx="210" cy="125" rx="14" ry="22" fill="#e8e0d0" stroke="#c0b090" strokeWidth="1.5" opacity="0.6" />
      {/* Retina */}
      <path d="M120 140 Q120 60 210 50 Q300 60 300 140" fill="none" stroke="#d0a090" strokeWidth="3" />
      {/* Optic nerve */}
      <path d="M100 140 Q80 145 55 155" stroke="#c0a090" strokeWidth="8" fill="none" strokeLinecap="round" />
      {/* Fovea */}
      <circle cx="280" cy="145" r="3" fill="#d0a090" />
      {/* Blind spot */}
      <circle cx="105" cy="148" r="5" fill="none" stroke="#c0a090" strokeWidth="1.5" strokeDasharray="2,2" />
      {/* Labels */}
      <Label x={240} y={42} text="Cornea" />
      <Leader x1={245} y1={48} x2={250} y2={55} />
      <Label x={175} y={80} text="Iris" />
      <Label x={210} y={145} text="Lens" dx={-12} />
      <Label x={155} y={80} text="Pupil" />
      <Label x={50} y={130} text="Optic nerve" />
      <Label x={295} y={148} text="Fovea" />
      <Label x={75} y={170} text="Blind spot" />
      <Label x={285} y={65} text="Retina" />
    </svg>
  );
}

// ── Kidney longitudinal section ──────────────────────────────────────────────
function KidneyDiagram({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 340 320" className={className} role="img" aria-label="Longitudinal section of the kidney">
      <rect width="340" height="320" fill="#faf6f0" rx="8" />
      {/* Kidney outline */}
      <path d="M80 60 Q40 80 40 160 Q40 250 90 270 Q140 280 160 260 Q150 180 155 140 Q160 80 140 60 Z"
        fill="#f0d8d0" stroke="#a06050" strokeWidth="2" />
      {/* Cortex (outer layer) */}
      <path d="M80 60 Q45 85 50 160 Q55 245 90 265 L90 255 Q60 240 60 160 Q60 90 85 70 Z"
        fill="#e8a090" opacity="0.4" />
      {/* Medulla (pyramids) */}
      <path d="M95 80 L125 160 L105 160 Z" fill="#d08068" opacity="0.5" />
      <path d="M130 75 L150 155 L130 155 Z" fill="#d08068" opacity="0.5" />
      <path d="M95 240 L125 170 L105 170 Z" fill="#d08068" opacity="0.5" />
      <path d="M130 235 L150 165 L130 165 Z" fill="#d08068" opacity="0.5" />
      {/* Renal pelvis */}
      <path d="M140 130 Q170 145 160 170 Q150 200 140 210 L145 150 Z" fill="#f5e0d0" stroke="#a06050" strokeWidth="1.5" />
      {/* Ureter */}
      <path d="M155 195 Q175 220 180 270" stroke="#a06050" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* Renal artery */}
      <path d="M55 100 Q65 110 75 120" stroke="#c44a3a" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Renal vein */}
      <path d="M55 120 Q65 130 75 140" stroke="#3a7db3" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Labels */}
      <Label x={5} y={75} text="Renal artery" fill="#c44a3a" />
      <Label x={5} y={100} text="Renal vein" fill="#3a7db3" />
      <Label x={155} y={75} text="Cortex" />
      <Label x={100} y={140} text="Medulla" fill="#8a4030" />
      <Label x={150} y={170} text="Renal" dx={5} dy={-5} />
      <Label x={150} y={175} text="pelvis" dx={5} />
      <Label x={175} y={270} text="Ureter" />
      <Label x={100} y={290} text="(pyramids shown in medulla)" fontSize="9" fill="#9a8a7e" />
    </svg>
  );
}

// ── Skin layers ─────────────────────────────────────────────────────────────
function SkinDiagram({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 420 320" className={className} role="img" aria-label="Cross-section of human skin">
      <rect width="420" height="320" fill="#faf6f0" rx="8" />
      {/* Epidermis */}
      <rect x="40" y="40" width="340" height="50" fill="#f0d8c8" stroke="#c09080" strokeWidth="1.5" />
      {/* Dermis */}
      <rect x="40" y="90" width="340" height="140" fill="#e8b8a0" stroke="#c09080" strokeWidth="1.5" />
      {/* Hypodermis */}
      <rect x="40" y="230" width="340" height="60" fill="#d8a890" stroke="#c09080" strokeWidth="1.5" />
      {/* Fat cells in hypodermis */}
      {[[80, 255], [140, 250], [200, 260], [260, 250], [320, 255]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="12" fill="#f0c8b0" stroke="#c09080" strokeWidth="0.8" />
      ))}
      {/* Hair follicle */}
      <path d="M250 40 L245 120 Q248 150 250 180" stroke="#8a6050" strokeWidth="2" fill="none" />
      <ellipse cx="250" cy="185" rx="10" ry="8" fill="#d8a890" stroke="#a07060" strokeWidth="1" />
      {/* Sweat gland */}
      <path d="M150 160 Q140 180 145 210 Q150 225 160 210 Q165 190 160 160 Z" fill="#d0e0f0" stroke="#8090a0" strokeWidth="1" opacity="0.6" />
      <path d="M155 160 Q155 140 150 40" stroke="#8090a0" strokeWidth="1" fill="none" strokeDasharray="3,2" />
      {/* Blood vessel */}
      <path d="M80 100 Q70 140 80 180 Q90 210 80 225" stroke="#c44a3a" strokeWidth="3" fill="none" />
      <path d="M100 105 Q95 145 105 175 Q110 205 100 225" stroke="#3a7db3" strokeWidth="3" fill="none" />
      {/* Labels */}
      <Label x={150} y={60} text="Epidermis" fontWeight="600" fill="#7a4a3a" />
      <Label x={150} y={135} text="Dermis" fontWeight="600" fill="#7a4a3a" />
      <Label x={280} y={255} text="Hypodermis (fat)" fontWeight="600" fill="#7a4a3a" />
      <Label x={255} y={120} text="Hair follicle" fontSize="10" />
      <Label x={165} y={200} text="Sweat gland" fontSize="10" />
      <Label x={55} y={130} text="Blood vessels" fontSize="10" />
    </svg>
  );
}

// ── Alveoli gas exchange ────────────────────────────────────────────────────
function AlveoliDiagram({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 420 280" className={className} role="img" aria-label="Gas exchange at the alveoli">
      <rect width="420" height="280" fill="#faf6f0" rx="8" />
      {/* Alveolus */}
      <circle cx="180" cy="120" r="70" fill="#fde8e0" stroke="#c08070" strokeWidth="2.5" />
      {/* Capillary network */}
      <path d="M70 110 Q100 115 130 110 Q160 105 180 110" stroke="#c44a3a" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M180 140 Q200 145 230 140 Q260 135 290 140" stroke="#3a7db3" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M70 140 Q100 145 130 140" stroke="#3a7db3" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M260 110 Q290 115 320 110" stroke="#c44a3a" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* Arrows for O₂ */}
      <path d="M170 80 L170 110" stroke="#2a8a4a" strokeWidth="2.5" fill="none" markerEnd="url(#arrow-green)" />
      <path d="M195 80 L195 110" stroke="#2a8a4a" strokeWidth="2.5" fill="none" markerEnd="url(#arrow-green)" />
      {/* Arrows for CO₂ */}
      <path d="M170 150 L170 135" stroke="#c44a3a" strokeWidth="2.5" fill="none" markerEnd="url(#arrow-red)" />
      <path d="M195 150 L195 135" stroke="#c44a3a" strokeWidth="2.5" fill="none" markerEnd="url(#arrow-red)" />
      <defs>
        <marker id="arrow-green" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#2a8a4a" />
        </marker>
        <marker id="arrow-red" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#c44a3a" />
        </marker>
      </defs>
      {/* Labels */}
      <Label x={165} y={75} text="O₂" fill="#2a8a4a" fontSize="13" fontWeight="700" />
      <Label x={185} y={75} text="O₂" fill="#2a8a4a" fontSize="13" fontWeight="700" />
      <Label x={145} y={155} text="CO₂" fill="#c44a3a" fontSize="13" fontWeight="700" />
      <Label x={185} y={155} text="CO₂" fill="#c44a3a" fontSize="13" fontWeight="700" />
      <Label x={175} y={125} text="Alveolus" fill="#7a4a3a" fontWeight="600" fontSize="10" />
      <Label x={25} y={110} text="Deoxygenated blood" fontSize="9" fill="#3a7db3" />
      <Label x={295} y={110} text="Oxygenated" fontSize="9" fill="#c44a3a" />
      <Label x={25} y={140} text="(from heart)" fontSize="9" fill="#3a7db3" />
      <Label x={295} y={140} text="(to heart)" fontSize="9" fill="#c44a3a" />
      <Label x={130} y={210} text="Alveolar wall (1 cell thick) + capillary wall (1 cell thick)" fontSize="10" fill="#7a4a3a" />
    </svg>
  );
}

// ── Nephron structure ───────────────────────────────────────────────────────
function NephronDiagram({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 420 340" className={className} role="img" aria-label="Structure of a nephron">
      <rect width="420" height="340" fill="#faf6f0" rx="8" />
      {/* Glomerulus */}
      <circle cx="80" cy="60" r="22" fill="none" stroke="#c44a3a" strokeWidth="2" />
      <path d="M60 50 Q70 40 80 50 Q90 60 100 50 M62 60 Q72 50 82 60 Q92 70 100 62 M60 72 Q70 62 80 72 Q90 82 100 72"
        stroke="#c44a3a" strokeWidth="1.5" fill="none" />
      {/* Bowman's capsule */}
      <path d="M55 40 Q40 35 35 55 Q35 80 55 85 Q70 85 75 70" fill="none" stroke="#a07060" strokeWidth="2" />
      {/* Proximal tubule */}
      <path d="M75 80 Q100 90 110 120 Q115 140 105 160" fill="none" stroke="#a07060" strokeWidth="3" />
      {/* Loop of Henle (descending) */}
      <path d="M105 160 Q108 200 105 250" fill="none" stroke="#a07060" strokeWidth="3" />
      {/* Loop bottom */}
      <path d="M105 250 Q120 260 135 250" fill="none" stroke="#a07060" strokeWidth="3" />
      {/* Loop ascending */}
      <path d="M135 250 Q138 200 135 160" fill="none" stroke="#a07060" strokeWidth="3" />
      {/* Distal tubule */}
      <path d="M135 160 Q145 130 170 110 Q190 95 210 90" fill="none" stroke="#a07060" strokeWidth="3" />
      {/* Collecting duct */}
      <path d="M210 90 Q215 120 210 160 Q215 210 210 270" fill="none" stroke="#a07060" strokeWidth="4" />
      {/* Labels */}
      <Label x={90} y={35} text="Glomerulus" fill="#c44a3a" fontSize="10" />
      <Label x={5} y={55} text="Bowman's" fontSize="10" />
      <Label x={5} y={68} text="capsule" fontSize="10" />
      <Label x={115} y={120} text="Proximal" fontSize="10" />
      <Label x={115} y={132} text="tubule" fontSize="10" />
      <Label x={110} y={210} text="Loop of" fontSize="10" />
      <Label x={110} y={222} text="Henle" fontSize="10" />
      <Label x={145} y={140} text="Distal" fontSize="10" />
    </svg>
  );
}

// ── Neuron structure ────────────────────────────────────────────────────────
function NeuronDiagram({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 420 280" className={className} role="img" aria-label="Structure of a neuron">
      <rect width="420" height="280" fill="#faf6f0" rx="8" />
      {/* Dendrites */}
      <path d="M60 100 Q40 80 30 60 M60 100 Q35 95 25 100 M60 100 Q40 120 30 140 M60 100 Q45 110 35 115"
        stroke="#a07060" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Cell body */}
      <ellipse cx="85" cy="100" rx="30" ry="25" fill="#f0d8d0" stroke="#a07060" strokeWidth="2" />
      <circle cx="85" cy="100" r="8" fill="#c0a090" />
      {/* Axon */}
      <path d="M115 100 Q200 100 250 105 Q300 110 350 100" stroke="#a07060" strokeWidth="3" fill="none" />
      {/* Myelin sheath segments */}
      {[140, 170, 200, 230, 260, 290, 320].map(x => (
        <ellipse key={x} cx={x} cy={100} rx="12" ry="9" fill="#e8d0b8" stroke="#a07060" strokeWidth="1" opacity="0.7" />
      ))}
      {/* Axon terminals */}
      <path d="M350 100 Q365 85 370 70 M350 100 Q365 115 370 130 M350 100 Q360 95 365 90 M350 100 Q360 105 365 110"
        stroke="#a07060" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Labels */}
      <Label x={5} y={50} text="Dendrites" fontSize="11" />
      <Label x={60} y={130} text="Cell body (nucleus)" fontSize="10" />
      <Label x={200} y={80} text="Myelin sheath" fontSize="10" />
      <Label x={200} y={130} text="Axon" fontSize="11" fontWeight="600" />
      <Label x={350} y={60} text="Axon terminals" fontSize="10" />
      <Label x={280} y={135} text="Node of Ranvier" fontSize="9" />
    </svg>
  );
}

// ── Reflex arc ──────────────────────────────────────────────────────────────
function ReflexArcDiagram({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 420 280" className={className} role="img" aria-label="The reflex arc pathway">
      <rect width="420" height="280" fill="#faf6f0" rx="8" />
      {/* Stimulus */}
      <text x="20" y="140" fontSize="11" fontWeight="600" fill="#7a4a3a">Stimulus</text>
      <path d="M70 140 L110 140" stroke="#7a4a3a" strokeWidth="2" markerEnd="url(#arrow-dark)" />
      {/* Receptor */}
      <rect x="115" y="125" width="60" height="30" rx="6" fill="#f0d8c8" stroke="#a07060" strokeWidth="1.5" />
      <text x="130" y="143" fontSize="10" fill="#7a4a3a">Receptor</text>
      {/* Sensory neuron */}
      <path d="M175 140 Q200 140 200 100 Q200 80 180 80" stroke="#3a7db3" strokeWidth="2.5" fill="none" markerEnd="url(#arrow-blue)" />
      <text x="205" y="90" fontSize="9" fill="#3a7db3">Sensory neuron</text>
      {/* Spinal cord */}
      <rect x="160" y="50" width="80" height="25" rx="6" fill="#e8c8b8" stroke="#a07060" strokeWidth="1.5" />
      <text x="172" y="67" fontSize="10" fill="#7a4a3a">Spinal cord</text>
      {/* Relay neuron */}
      <path d="M200 75 Q240 80 260 80" stroke="#8a6050" strokeWidth="2" fill="none" strokeDasharray="3,2" markerEnd="url(#arrow-dark)" />
      <text x="225" y={45} fontSize="9" fill="#8a6050">Relay neuron</text>
      {/* Motor neuron */}
      <path d="M260 80 Q280 80 280 120 Q280 140 300 140" stroke="#c44a3a" strokeWidth="2.5" fill="none" markerEnd="url(#arrow-red)" />
      <text x={285} y={110} fontSize="9" fill="#c44a3a">Motor neuron</text>
      {/* Effector */}
      <rect x="305" y="125" width="60" height="30" rx="6" fill="#f0d8c8" stroke="#a07060" strokeWidth="1.5" />
      <text x="316" y="143" fontSize="10" fill="#7a4a3a">Effector</text>
      {/* Response */}
      <path d="M365 140 L395 140" stroke="#7a4a3a" strokeWidth="2" markerEnd="url(#arrow-dark)" />
      <text x="370" y={130} fontSize="10" fontWeight="600" fill="#7a4a3a">Response</text>
      <defs>
        <marker id="arrow-dark" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#7a4a3a" />
        </marker>
        <marker id="arrow-blue" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#3a7db3" />
        </marker>
        <marker id="arrow-red" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#c44a3a" />
        </marker>
      </defs>
    </svg>
  );
}

// ── Breathing mechanism ────────────────────────────────────────────────────
function BreathingDiagram({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 420 300" className={className} role="img" aria-label="Inhalation and exhalation mechanism">
      <rect width="420" height="300" fill="#faf6f0" rx="8" />
      {/* Inhalation (left) */}
      <text x="90" y="30" fontSize="13" fontWeight="600" fill="#2a7d4a">Inhalation</text>
      {/* Ribcage - expanded */}
      <path d="M50 50 Q40 70 40 100 Q40 130 50 150" stroke="#8a6050" strokeWidth="2" fill="none" />
      <path d="M140 50 Q150 70 150 100 Q150 130 140 150" stroke="#8a6050" strokeWidth="2" fill="none" />
      <path d="M55 60 L135 60 M58 80 L132 80 M60 100 L130 100 M58 120 L132 120 M55 140 L135 140"
        stroke="#a08070" strokeWidth="1" />
      {/* Lungs - expanded */}
      <ellipse cx="75" cy="90" rx="18" ry="30" fill="#f0d8d0" stroke="#a07060" strokeWidth="1.5" />
      <ellipse cx="115" cy="90" rx="18" ry="30" fill="#f0d8d0" stroke="#a07060" strokeWidth="1.5" />
      {/* Diaphragm - flattened */}
      <path d="M50 155 Q95 165 140 155" stroke="#8a6050" strokeWidth="3" fill="none" />
      <path d="M50 155 Q95 175 140 155" fill="none" stroke="#c0a090" strokeWidth="1" strokeDasharray="3,2" />
      <text x="60" y="175" fontSize="9" fill="#7a4a3a">Diaphragm contracts</text>
      <text x="60" y="187" fontSize="9" fill="#7a4a3a">(flattens)</text>
      {/* Arrow showing air in */}
      <path d="M95 35 L95 55" stroke="#2a7d4a" strokeWidth="2.5" markerEnd="url(#arrow-green2)" />
      <text x="105" y={48} fontSize="9" fill="#2a7d4a">Air in</text>
      {/* Exhalation (right) */}
      <text x="290" y="30" fontSize="13" fontWeight="600" fill="#c44a3a">Exhalation</text>
      {/* Ribcage - contracted */}
      <path d="M250 55 Q245 75 245 100 Q245 125 250 145" stroke="#8a6050" strokeWidth="2" fill="none" />
      <path d="M330 55 Q335 75 335 100 Q335 125 330 145" stroke="#8a6050" strokeWidth="2" fill="none" />
      <path d="M255 65 L325 65 M257 82 L323 82 M258 100 L322 100 M257 118 L323 118 M255 135 L325 135"
        stroke="#a08070" strokeWidth="1" />
      {/* Lungs - smaller */}
      <ellipse cx="275" cy="95" rx="14" ry="24" fill="#e8d0c8" stroke="#a07060" strokeWidth="1.5" />
      <ellipse cx="305" cy="95" rx="14" ry="24" fill="#e8d0c8" stroke="#a07060" strokeWidth="1.5" />
      {/* Diaphragm - domed */}
      <path d="M250 145 Q290 130 330 145" stroke="#8a6050" strokeWidth="3" fill="none" />
      <path d="M250 145 Q290 160 330 145" fill="none" stroke="#c0a090" strokeWidth="1" strokeDasharray="3,2" />
      <text x="255" y="175" fontSize="9" fill="#7a4a3a">Diaphragm relaxes</text>
      <text x="255" y="187" fontSize="9" fill="#7a4a3a">(domes up)</text>
      {/* Arrow showing air out */}
      <path d="M290 55 L290 35" stroke="#c44a3a" strokeWidth="2.5" markerEnd="url(#arrow-red2)" />
      <text x="298" y={48} fontSize="9" fill="#c44a3a">Air out</text>
      <defs>
        <marker id="arrow-green2" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#2a7d4a" />
        </marker>
        <marker id="arrow-red2" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill="#c44a3a" />
        </marker>
      </defs>
    </svg>
  );
}

// ── Blood vessels comparison ────────────────────────────────────────────────
function BloodVesselsDiagram({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 420 280" className={className} role="img" aria-label="Comparison of artery, vein, and capillary">
      <rect width="420" height="280" fill="#faf6f0" rx="8" />
      {/* Artery */}
      <circle cx="80" cy="80" r="38" fill="none" stroke="#c44a3a" strokeWidth="8" />
      <circle cx="80" cy="80" r="28" fill="#fde0e0" />
      <text x="55" y="140" fontSize="12" fontWeight="600" fill="#c44a3a">Artery</text>
      <text x="45" y="155" fontSize="9" fill="#7a4a3a">Thick walls</text>
      <text x="43" y="167" fontSize="9" fill="#7a4a3a">Narrow lumen</text>
      <text x="38" y="179" fontSize="9" fill="#7a4a3a">High pressure</text>
      {/* Vein */}
      <circle cx="210" cy="80" r="38" fill="none" stroke="#3a7db3" strokeWidth="3" />
      <circle cx="210" cy="80" r="32" fill="#e0eef8" />
      <path d="M180 85 L195 80 L180 75 Z M225 85 L240 80 L225 75 Z" fill="#3a7db3" opacity="0.4" />
      <text x="190" y="140" fontSize="12" fontWeight="600" fill="#3a7db3">Vein</text>
      <text x="180" y="155" fontSize="9" fill="#7a4a3a">Thin walls</text>
      <text x="175" y="167" fontSize="9" fill="#7a4a3a">Wide lumen</text>
      <text x="170" y="179" fontSize="9" fill="#7a4a3a">Has valves</text>
      {/* Capillary */}
      <circle cx="340" cy="80" r="10" fill="none" stroke="#9a6a5a" strokeWidth="1.5" />
      <circle cx="340" cy="80" r="8" fill="#fde8e0" />
      <text x="318" y="140" fontSize="11" fontWeight="600" fill="#9a6a5a">Capillary</text>
      <text x="305" y="155" fontSize="9" fill="#7a4a3a">1 cell thick</text>
      <text x="305" y="167" fontSize="9" fill="#7a4a3a">Site of</text>
      <text x="300" y="179" fontSize="9" fill="#7a4a3a">exchange</text>
    </svg>
  );
}

// ── Digestive system overview ──────────────────────────────────────────────
function DigestiveSystemDiagram({ className }: DiagramProps) {
  return (
    <svg viewBox="0 0 420 400" className={className} role="img" aria-label="Overview of the digestive system">
      <rect width="420" height="400" fill="#faf6f0" rx="8" />
      {/* Mouth */}
      <ellipse cx="210" cy="40" rx="25" ry="15" fill="#f0d8d0" stroke="#a07060" strokeWidth="1.5" />
      {/* Oesophagus */}
      <path d="M210 55 L210 110" stroke="#a07060" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* Stomach */}
      <path d="M175 110 Q140 120 135 160 Q140 200 175 210 Q220 215 230 180 L230 120 Z"
        fill="#f0d8d0" stroke="#a07060" strokeWidth="2" />
      {/* Liver */}
      <path d="M250 80 Q300 75 320 100 Q325 130 310 150 Q280 155 260 140 Z"
        fill="#e8a090" stroke="#a07060" strokeWidth="1.5" opacity="0.6" />
      {/* Pancreas */}
      <path d="M240 165 Q270 175 300 170 Q310 175 300 185 Q280 190 250 180 Z"
        fill="#e8c890" stroke="#a07060" strokeWidth="1" opacity="0.6" />
      {/* Small intestine */}
      <path d="M190 215 Q150 225 140 250 Q145 270 180 265 Q210 260 200 285 Q190 310 220 305 Q250 300 230 330 Q210 350 240 345"
        stroke="#d08060" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M195 215 Q235 225 250 250 Q255 270 220 270 Q195 275 210 295 Q230 310 200 320 Q175 330 195 350 Q210 365 235 350"
        stroke="#d08060" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Large intestine */}
      <path d="M130 220 Q115 250 115 300 Q115 350 145 365 Q250 370 300 360 Q330 350 320 320"
        stroke="#b07060" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.5" />
      {/* Labels */}
      <Label x={225} y={42} text="Mouth" fontSize="10" />
      <Label x={215} y={85} text="Oesophagus" fontSize="10" />
      <Label x={235} y={145} text="Stomach" fontWeight="600" />
      <Label x={310} y={95} text="Liver" fontSize="10" />
      <Label x={275} y={195} text="Pancreas" fontSize="9" />
      <Label x={155} y={290} text="Small intestine" fontSize="10" />
      <Label x={250} y={375} text="Large intestine" fontSize="10" />
    </svg>
  );
}

// ── Registry ────────────────────────────────────────────────────────────────
const DIAGRAMS: Record<string, React.FC<DiagramProps>> = {
  "heart-internal": HeartDiagram,
  "brain-sagittal": BrainDiagram,
  "eye-cross-section": EyeDiagram,
  "kidney-longitudinal": KidneyDiagram,
  "skin-layers": SkinDiagram,
  "alveoli-gas-exchange": AlveoliDiagram,
  "nephron-structure": NephronDiagram,
  "neuron-structure": NeuronDiagram,
  "reflex-arc": ReflexArcDiagram,
  "breathing-mechanism": BreathingDiagram,
  "blood-vessels": BloodVesselsDiagram,
  "digestive-system": DigestiveSystemDiagram,
};

export function Diagram({ name, className }: { name: string; className?: string }) {
  const [show, setShow] = useState(true);
  const Component = DIAGRAMS[name];
  if (!Component) return null;
  return (
    <figure className={`diagram-figure ${className ?? ""}`}>
      <Component className="diagram-svg" />
      <figcaption className="diagram-caption">{/* caption is part of the SVG */}</figcaption>
    </figure>
  );
}

export function DiagramToggle({ name, caption }: { name: string; caption?: string }) {
  const [open, setOpen] = useState(false);
  const Component = DIAGRAMS[name];
  if (!Component) return null;
  return (
    <div className="diagram-toggle">
      <button
        type="button"
        className={`diagram-toggle-btn ${open ? "active" : ""}`}
        onClick={() => setOpen(!open)}
      >
        📐 {open ? "Hide diagram" : `Show diagram: ${caption ?? "Internal structure"}`}
      </button>
      {open && (
        <figure className="diagram-figure">
          <Component className="diagram-svg" />
        </figure>
      )}
    </div>
  );
}
