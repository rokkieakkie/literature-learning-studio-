"use client";

import { ShortStoryExerciseTabs, useExerciseSheet } from "./short-story-exercise-tabs";
import { LiteratureVocabularyTest } from "./literature-vocabulary-test";
import { ShortStoryVocabularyPages } from "./short-story-vocabulary-pages";
import content from "./seventh-grade-content.json";
import { useSeventhGradeMemo } from "./use-seventh-grade-memo";

export const seventhGradeKinds = ["Reading", "Exercises", "Vocabulary", "Vocabulary Test"] as const;
export type SeventhGradeKind = (typeof seventhGradeKinds)[number];

export function SeventhGradeMaterial({ kind, onPrint, onOpen }: {
  kind: SeventhGradeKind;
  onPrint: (part: string) => void;
  onOpen: (kind: SeventhGradeKind) => void;
}) {
  const { exerciseSheet, selectSheet } = useExerciseSheet(kind);
  const notes = useSeventhGradeMemo(kind === "Reading");

  return <section className={`full-material seventh-grade-material${kind === "Vocabulary Test" ? " sg-vocabulary-test" : ""}`} id="selected-material" data-seventh-grade-kind={kind}>
    {kind !== "Vocabulary Test" && <div className="material-title-row">
      <div><span>SEVENTH GRADE · GARY SOTO</span><h2>{kind}</h2></div>
      <button onClick={() => onPrint(kind === "Exercises" ? exerciseSheet : kind.toLowerCase())}>
        {kind === "Exercises" ? exerciseSheet === "answers" ? "Print answers" : "Print questions" : "Print"}
      </button>
    </div>}
    <div className="level-row sg-material-switch" role="group" aria-label="Seventh Grade materials">
      {seventhGradeKinds.map((part) => <button key={part} className={kind === part ? "active" : ""} aria-pressed={kind === part} onClick={() => onOpen(part)}>{part}</button>)}
    </div>

    {kind === "Reading" && <>
      <div className="sg-reading-layout">
        <article className="sg-reading-content">
          <h3>Seventh Grade</h3><p className="sg-author">Gary Soto</p>
          <p className="sg-publication">From <em>Baseball in April and Other Stories</em> (1990)</p>
          <div className="sg-story" dangerouslySetInnerHTML={{ __html: content.storyHtml }} />
        </article>
        <aside className="sg-memo" aria-labelledby="sg-memo-title">
          <h3 id="sg-memo-title">Memo</h3>
          <textarea id="sg-memo-text" rows={12} value={notes.memo} readOnly={!notes.ready} aria-labelledby="sg-memo-title" aria-describedby="sg-memo-status" onChange={(event) => notes.change(event.target.value)} onBlur={() => void notes.flush()} />
          <p id="sg-memo-status" role="status">{notes.status}</p>
          {notes.conflict && <div className="sg-memo-conflict">
            <details><summary>View saved memo</summary><pre style={{ whiteSpace: "pre-wrap" }}>{notes.conflict.content || "(Empty memo)"}</pre></details>
            <button onClick={() => notes.resolve(false)}>Use saved memo</button>
            <button onClick={() => notes.resolve(true)}>Keep my version</button>
          </div>}
        </aside>
      </div>
      <section className="sg-reading-questions" aria-labelledby="sg-reading-questions-title">
        <h3 id="sg-reading-questions-title">Reading Questions</h3>
        <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
        <div dangerouslySetInnerHTML={{ __html: content.readingQuestionsHtml }} />
      </section>
    </>}

    {kind === "Exercises" && <ShortStoryExerciseTabs
      exerciseSheet={exerciseSheet} selectSheet={selectSheet}
      questions={content.questionSheets.map((html, index) => <section className="sg-sheet" key={index} dangerouslySetInnerHTML={{ __html: html }} />)}
      answers={content.answerSheets.map((html, index) => <section className="sg-sheet" key={index} dangerouslySetInnerHTML={{ __html: html }} />)}
    />}

    {kind === "Vocabulary Test" && <LiteratureVocabularyTest
      label="SEVENTH GRADE · GARY SOTO"
      words={content.words.map(({ word }) => word)}
      question={<>Why does Victor try to <strong>bluff</strong> in French class? Why does he look at Mr. Bueller <strong>sheepishly</strong> afterward? Use one detail from the story in your 2–3 sentence answer.</>}
      onPrint={() => onPrint("test")}
    />}
    {kind === "Vocabulary" && <ShortStoryVocabularyPages story="Seventh Grade" words={content.words} onPrint={onPrint} />}
  </section>;
}
