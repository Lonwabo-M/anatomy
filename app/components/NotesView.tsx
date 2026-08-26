"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Organ } from "../i18n/merge";
import type { OrganId } from "../lib/anatomy-data";
import { notes, systemsById, type NoteDef } from "../lib/curriculum-data";
import { format, type UiDictionary } from "../i18n/types";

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
      <ul className="note-points">
        {note.points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
      <h3>{t.sections.keyTerms}</h3>
      <dl className="note-definitions">
        {note.definitions.map((d) => (
          <div key={d.term}>
            <dt>{d.term}</dt>
            <dd>{d.definition}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
