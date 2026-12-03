"use client";

import chapters from "./lemonade-chapters.json";
import { ShortStoryExerciseTabs, useExerciseSheet } from "./short-story-exercise-tabs";

export type WorksheetKind = "Class Material" | "Homework" | "Teacher Materials" | "Teacher Plan";
type Chapter = (typeof chapters)[keyof typeof chapters];

function ResponseLines({ count }: { count: number }) {
  return <div aria-hidden="true">{Array.from({ length: count }, (_, i) => <div key={i} className="line" />)}</div>;
}

function QuestionGroup({ title, questions, answers, firstNumber, withAnswers, lines = 3, chooseOne = false }: {
  title: string;
  questions: string[];
  answers: string[];
  firstNumber: number;
  withAnswers: boolean;
  lines?: number;
  chooseOne?: boolean;
}) {
  if (!questions.length) return null;
  return <section className="story-question-group">
    <h4>{title}</h4>
    {chooseOne && <p className="instruction">Choose one.</p>}
    <ol start={firstNumber}>{questions.map((question, i) => (
      <li key={question} className="question">
        <p>{question}</p>
        {withAnswers
          ? <p className="answer-response"><span className="answer-label">Suggested answer · </span><mark className="answer"><strong>{answers[i]}</strong></mark></p>
          : !chooseOne && <ResponseLines count={lines} />}
      </li>
    ))}</ol>
    {chooseOne && !withAnswers && <ResponseLines count={lines} />}
  </section>;
}

function LemonadeSheet({ material, kind, withAnswers }: {
  material: Chapter;
  kind: WorksheetKind;
  withAnswers: boolean;
}) {
  const isHomework = kind === "Homework";
  const isTeacher = kind === "Teacher Materials" || kind === "Teacher Plan";
  const count = isHomework && "homeworkQuestionCount" in material ? material.homeworkQuestionCount : material.questions.length;
  const nextNumber = count + 1;
  return <article className="sg-sheet ransom-story-sheet">
    <h3 className="sg-sheet-title">The Lemonade War</h3>
    <p className="byline">Chapter {material.chapter} · {material.title} · {kind}{withAnswers && " · Answer Key"}</p>
    {!withAnswers && <p className="details">Name __________________________　 Date __________________</p>}
    <p className="paragraph-direction"><strong>Use details from Chapter {material.chapter}. Write your own answers in complete sentences.</strong></p>
    {isTeacher && !withAnswers && <p className="instruction">The Answers tab includes the chapter plot and teaching notes.</p>}
    {!isHomework && <section className="story-question-group">
      <h4>{material.focus}</h4>
      <p>Complete the chart. Separate the character's actions from what those actions suggest.</p>
      <table>
        <thead><tr><th scope="col">Character</th><th scope="col">Characteristic / Trait</th><th scope="col">Evidence / What It Shows</th></tr></thead>
        <tbody>{material.characters.map((row, index) => <tr key={index}>
          <th scope="row">{row.name}</th>
          <td>{withAnswers && <mark className="answer"><strong>{row.trait}</strong></mark>}</td>
          <td>{withAnswers && <mark className="answer"><strong>{row.evidence}</strong></mark>}</td>
        </tr>)}</tbody>
      </table>
    </section>}
    <QuestionGroup title="Key Comprehension & Inference Questions" firstNumber={1}
      questions={material.questions.slice(0, count)} answers={material.answers.comprehension} withAnswers={withAnswers} />
    {!isHomework ? <>
      {material.discussion && <QuestionGroup title="Discussion" firstNumber={nextNumber} questions={[material.discussion]}
        answers={[material.answers.discussion]} withAnswers={withAnswers} lines={4} />}
      <QuestionGroup title="Short Writing · Choose Your Level" firstNumber={nextNumber + Number(Boolean(material.discussion))}
        questions={material.levels} answers={material.answers.levels} withAnswers={withAnswers} chooseOne lines={6} />
    </> : <>
      <QuestionGroup title="Short Writing" firstNumber={nextNumber} questions={material.writing}
        answers={material.answers.writing} withAnswers={withAnswers} lines={5} />
      <QuestionGroup title="Homework Choice" firstNumber={nextNumber + material.writing.length}
        questions={material.homework.map(item => `${item.title} — ${item.prompt}`)} answers={material.answers.homework}
        withAnswers={withAnswers} chooseOne lines={6} />
    </>}
    {isTeacher && withAnswers && <section className="lemonade-source-plan">
      <h3>Additional Plot Support</h3>
      {material.plot.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
      <h3>Original Teaching Notes &amp; Activities</h3>
      {material.teacherPlan.map((note, i) => note.heading ? <h4 key={i}>{note.text}</h4> : <p key={i}>{note.text}</p>)}
    </section>}
  </article>;
}

export function LemonadeWorksheet({ material, kind, onPrint }: {
  material: Chapter;
  kind: WorksheetKind;
  onPrint: (sheet: "questions" | "answers") => void;
}) {
  const { exerciseSheet, selectSheet } = useExerciseSheet(`Lemonade Ch${material.chapter} ${kind}`, true);
  return <section id="selected-material" className="full-material seventh-grade-material ransom-class-material" aria-label={`The Lemonade War · Chapter ${material.chapter} · ${kind}`}>
    <style media="print">{`@page { size: A4 portrait; margin: 16mm 17mm; }`}</style>
    <div className="material-title-row">
      <div><span>THE LEMONADE WAR · CHAPTER {material.chapter} · {material.title.toUpperCase()}</span><h2>{kind}</h2></div>
      <button type="button" onClick={() => onPrint(exerciseSheet)}>{exerciseSheet === "questions" ? "Print questions" : "Print answers"}</button>
    </div>
    <ShortStoryExerciseTabs exerciseSheet={exerciseSheet} selectSheet={selectSheet}
      questions={<LemonadeSheet material={material} kind={kind} withAnswers={false} />}
      answers={<LemonadeSheet material={material} kind={kind} withAnswers />} />
    {material.sourceUrl && <p className="lemonade-source-link"><a href={material.sourceUrl} target="_blank" rel="noreferrer">Original Google Doc · Chapter {material.chapter}</a></p>}
  </section>;
}
