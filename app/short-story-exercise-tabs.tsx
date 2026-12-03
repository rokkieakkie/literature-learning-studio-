"use client";

import { useEffect, useState, type ReactNode } from "react";

type Sheet = "questions" | "answers";

export function useExerciseSheet(material: string, syncResource = false) {
  const [exerciseSheet, setExerciseSheet] = useState<Sheet>("questions");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (syncResource && params.get("resource") !== material) return;
    if (params.get("sheet") === "answers" || params.get("printValue") === "answers" || window.location.hash === "#answers") {
      setExerciseSheet("answers");
    }
  }, [material, syncResource]);

  const selectSheet = (sheet: Sheet) => {
    setExerciseSheet(sheet);
    const url = new URL(window.location.href);
    if (syncResource) url.searchParams.set("resource", material);
    if (sheet === "answers") url.searchParams.set("sheet", "answers");
    else url.searchParams.delete("sheet");
    url.hash = "selected-material";
    window.history.replaceState(null, "", url.href);
  };

  return { exerciseSheet, selectSheet };
}

export function ShortStoryExerciseTabs({ exerciseSheet, selectSheet, questions, answers }: {
  exerciseSheet: Sheet;
  selectSheet: (sheet: Sheet) => void;
  questions: ReactNode;
  answers: ReactNode;
}) {
  return <>
      <div className="level-row sg-exercise-tabs" role="tablist" aria-label="Worksheet view">
        {(["questions", "answers"] as const).map((sheet) => <button key={sheet} id={`sg-tab-${sheet}`} role="tab" aria-selected={exerciseSheet === sheet} aria-controls={`sg-panel-${sheet}`} tabIndex={exerciseSheet === sheet ? 0 : -1} className={exerciseSheet === sheet ? "active" : ""} onClick={() => selectSheet(sheet)} onKeyDown={(event) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
          event.preventDefault();
          const next = event.key === "Home" ? "questions" : event.key === "End" ? "answers" : sheet === "questions" ? "answers" : "questions";
          selectSheet(next);
          document.getElementById(`sg-tab-${next}`)?.focus();
        }}>{sheet === "questions" ? "Questions" : "Answers"}</button>)}
      </div>
      <section id="sg-panel-questions" className="sg-exercise-panel" role="tabpanel" aria-labelledby="sg-tab-questions" hidden={exerciseSheet !== "questions"}>
        {questions}
      </section>
      <section id="sg-panel-answers" className="sg-exercise-panel" role="tabpanel" aria-labelledby="sg-tab-answers" hidden={exerciseSheet !== "answers"}>
        {answers}
      </section>
  </>;
}
