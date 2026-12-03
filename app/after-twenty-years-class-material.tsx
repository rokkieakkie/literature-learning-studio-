"use client";

import { AfterTwentyYearsForeshadowingSheet, AfterTwentyYearsSituationalIronySheet } from "./after-twenty-years-irony-sheet";
import { ShortStoryExerciseTabs, useExerciseSheet } from "./short-story-exercise-tabs";

const sections = [
  {
    title: "Critical Thinking",
    firstNumber: 1,
    lines: 4,
    questions: [
      {
        prompt: "Bob tells the policeman a lot about himself while he waits. Which detail makes you doubt how Bob made his money out West? Explain what it suggests.",
        answer: "Bob says he had to compete with “some of the sharpest wits going” to get his money. He also wears a large diamond scarfpin and carries a watch set with diamonds. Honest work does not usually need “sharp wits” against other people, so I started to wonder whether Bob had cheated someone. The ending proves this when the police call him “Silky” Bob and say Chicago wants him."
      },
      {
        prompt: "Bob calls Jimmy “a kind of plodder.” After twenty years, which man really did better? Use one detail from the story to explain your thinking.",
        answer: "I think Jimmy did better, even though Bob has more money. Jimmy has a steady job as a police officer and is still honest. Bob has diamonds, but he is “wanted in Chicago” and ends the night under arrest. Jimmy moved slowly, like a plodder, but he did not lose himself the way Bob did."
      }
    ]
  },
  {
    title: "Creative Writing",
    firstNumber: 3,
    lines: 5,
    questions: [
      {
        prompt: "Jimmy’s note to Bob is only four sentences long. Imagine Bob writes back from the police station that night. Write his reply in three or four sentences.",
        answer: "Jimmy, I came a thousand miles to keep our promise, and you kept it too, in your own way. I was angry when I read your note, but my hand stopped shaking when I understood why you walked away. You were always the truest chap I knew, and tonight you were true to your badge. When this is over, I hope we can have that dinner after all. Bob."
      }
    ]
  },
  {
    title: "Social Issues",
    firstNumber: 4,
    lines: 4,
    questions: [
      {
        prompt: "Jimmy could not arrest his friend himself, so he sent a plainclothes officer. Should police officers step back from a case when a friend or family member is involved? Explain your view.",
        answer: "I think officers should step back when someone close to them is involved. A friend might be treated too gently or too harshly, and people may not trust the result. Jimmy still made sure the law was followed, but he let another officer do the arrest. That way he was fair to the people Bob hurt and honest about his own feelings."
      },
      {
        prompt: "Bob says New York puts a man “in a groove,” while the West gives him a “razor-edge.” Is being sharp and successful always a good thing? When can wanting success lead people to break the rules?",
        answer: "Being sharp is not always good. Bob is proud of his success, but he does not say how he got it, and the police are looking for him. When people care only about winning or getting rich, they may start to think cheating is clever. Success matters most when people can be proud of how they reached it."
      }
    ]
  }
];

function ClassMaterialSheet({ withAnswers }: { withAnswers: boolean }) {
  return <article className="sg-sheet ransom-story-sheet">
    <h3 className="sg-sheet-title">After Twenty Years</h3>
    <p className="byline">O. Henry · {withAnswers ? "Answer Key" : "Class Material"}</p>
    {!withAnswers && <p className="details">Name __________________________　 Date __________________</p>}
    <p className="paragraph-direction"><strong>Write one paragraph for each question.</strong></p>
    {sections.map(({ title, firstNumber, lines, questions }) => (
      <section className="story-question-group" key={title}>
        <h4>{title}</h4>
        <ol start={firstNumber}>
          {questions.map(({ prompt, answer }) => (
            <li className="question" key={prompt}>
              <p>{prompt}</p>
              {withAnswers
                ? <p className="answer-response"><span className="answer-label">Sample answer · </span><mark className="answer"><strong>{answer}</strong></mark></p>
                : <div aria-hidden="true">{Array.from({ length: lines }, (_, i) => <div className="line" key={i} />)}</div>}
            </li>
          ))}
        </ol>
      </section>
    ))}
  </article>;
}

export type AfterTwentyYearsLesson = "Class Material" | "Foreshadowing" | "Situational Irony";

export function AfterTwentyYearsClassMaterial({ lesson = "Class Material", onPrint }: {
  lesson?: AfterTwentyYearsLesson;
  onPrint: (sheet: "questions" | "answers") => void;
}) {
  const { exerciseSheet, selectSheet } = useExerciseSheet(`After Twenty Years ${lesson}`);
  const Sheet = lesson === "Class Material" ? ClassMaterialSheet : lesson === "Foreshadowing" ? AfterTwentyYearsForeshadowingSheet : AfterTwentyYearsSituationalIronySheet;
  return <section id="selected-material" className="full-material seventh-grade-material ransom-class-material" aria-label={`After Twenty Years · ${lesson}`}>
    <style media="print">{`@page { size: A4 portrait; margin: 16mm 17mm; }`}</style>
    <div className="material-title-row">
      <div><span>AFTER TWENTY YEARS · O. HENRY</span><h2>{lesson}</h2></div>
      <button type="button" onClick={() => onPrint(exerciseSheet)}>{exerciseSheet === "questions" ? "Print questions" : "Print answers"}</button>
    </div>
    <ShortStoryExerciseTabs exerciseSheet={exerciseSheet} selectSheet={selectSheet}
      questions={<Sheet withAnswers={false} />} answers={<Sheet withAnswers />} />
  </section>;
}
