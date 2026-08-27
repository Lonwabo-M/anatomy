"use client";

import { useState } from "react";
import { ChevronDown, Lightbulb, AlertTriangle } from "lucide-react";
import type { Organ } from "../i18n/merge";
import type { OrganId } from "../lib/anatomy-data";
import { notes, systemsById, type NoteDef } from "../lib/curriculum-data";
import { format, type UiDictionary } from "../i18n/types";
import { DiagramToggle } from "./Diagrams";

export function NotesView({
  organs,
  organById,
  onSelectOrgan,
  t,
}: {
  organs: Organ[];
  organById: Record<OrganId, Organ>;
  onSelectOrgan: (id: OrganId) => void;
  t: UiDictionary;
}) {
  const [openNote, setOpenNote] = useState<string | null>(notes[0]?.id ?? null);

  return (
    <div className="page-view notes-view">
      <div className="page-header">
        <h1>{t.sections.notesTitle}</h1>
        <p>{t.sections.notesDescription}</p>
        <span className="caps-badge">{t.sections.capsAligned}</span>
      </div>

      <div className="notes-accordion">
        {notes.map((note) => {
          const isOpen = openNote === note.id;
          const system = systemsById[note.systemId];
          return (
            <article
              key={note.id}
              className={`note-card ${isOpen ? "expanded" : ""}`}
              style={{ "--card-accent": system?.accent ?? "#999" } as React.CSSProperties}
            >
              <button
                type="button"
                className="note-card-header"
                onClick={() => setOpenNote(isOpen ? null : note.id)}
                aria-expanded={isOpen}
              >
                <div>
                  <h2>{note.topic}</h2>
                  <span className="grade-tag">
                    {format(t.sections.grade, { grade: String(note.grade) })}
                  </span>
                </div>
                <ChevronDown size={20} className={`chevron ${isOpen ? "up" : ""}`} />
              </button>

              {isOpen && <NoteBody note={note} t={t} />}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function NoteBody({ note, t }: { note: NoteDef; t: UiDictionary }) {
  return (
    <div className="note-body">
      {/* Diagram */}
      {note.diagram && (
        <DiagramToggle name={note.diagram} caption={note.diagramCaption} />
      )}

      {/* Key points */}
      <ul className="note-points">
        {note.points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>

      {/* Key terms */}
      <h3>{t.sections.keyTerms}</h3>
      <dl className="note-definitions">
        {note.definitions.map((d) => (
          <div key={d.term}>
            <dt>{d.term}</dt>
            <dd>{d.definition}</dd>
          </div>
        ))}
      </dl>

      {/* Exam tips */}
      {note.examTips.length > 0 && (
        <div className="exam-tips-box">
          <h4><Lightbulb size={16} /> Exam Tips</h4>
          <ul>
            {note.examTips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Common mistakes */}
      {note.commonMistakes.length > 0 && (
        <div className="common-mistakes-box">
          <h4><AlertTriangle size={16} /> Common Mistakes to Avoid</h4>
          <ul>
            {note.commonMistakes.map((mistake, i) => (
              <li key={i}>{mistake}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
