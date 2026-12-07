"use client";

import { CopAndAnthemSummarySheet } from "./cop-and-anthem-summary-sheet";
import { ShortStoryExerciseTabs, useExerciseSheet } from "./short-story-exercise-tabs";

export function CopAndAnthemClassMaterial({ onPrint }: { onPrint: (sheet: "questions" | "answers") => void }) {
  const { exerciseSheet, selectSheet } = useExerciseSheet("The Cop and the Anthem Summary Writing");
  return <section id="selected-material" className="full-material seventh-grade-material ransom-class-material" aria-label="The Cop and the Anthem · Summary Writing">
    <style media="print">{`@page { size: A4 portrait; margin: 16mm 17mm; }`}</style>
    <div className="material-title-row">
      <div><span>THE COP AND THE ANTHEM · O. HENRY</span><h2>Summary Writing</h2></div>
      <button type="button" onClick={() => onPrint(exerciseSheet)}>{exerciseSheet === "questions" ? "Print questions" : "Print answers"}</button>
    </div>
    <ShortStoryExerciseTabs exerciseSheet={exerciseSheet} selectSheet={selectSheet}
      questions={<CopAndAnthemSummarySheet withAnswers={false} />} answers={<CopAndAnthemSummarySheet withAnswers />} />
  </section>;
}
