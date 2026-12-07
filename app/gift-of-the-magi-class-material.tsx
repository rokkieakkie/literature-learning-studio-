"use client";

import { GiftOfTheMagiSituationalIronySheet } from "./gift-of-the-magi-irony-sheet";
import { ShortStoryExerciseTabs, useExerciseSheet } from "./short-story-exercise-tabs";

const sections = [
  {
    title: "Critical Thinking",
    firstNumber: 1,
    lines: 4,
    questions: [
      {
        prompt: "Della has only $1.87 the day before Christmas. Which details show how hard she and Jim are living? Explain why these details make her decision to sell her hair more powerful.",
        answer: "Della saved her pennies by arguing with the grocer and the butcher, and the flat costs only $8 a week. Jim’s pay has dropped from $30 to $20, he needs a new overcoat, and he has no gloves. Because they have so little, Della’s hair and Jim’s watch are the only valuable things they own. That makes giving them up a true sacrifice, not just a nice gesture."
      },
      {
        prompt: "The narrator calls Della and Jim “two foolish children,” then says they are “the wisest” of all who give gifts. How can they be both foolish and wise? Use one detail from the story.",
        answer: "They are foolish because their gifts cannot be used: Jim has no watch for the chain, and Della has no long hair for the combs. But they are wise because each one gave up the thing they loved most for the other person. Jim even smiles and says to put the presents away and cook the chops. The real gift is their love, and that cannot be wasted."
      }
    ]
  },
  {
    title: "Creative Writing",
    firstNumber: 3,
    lines: 5,
    questions: [
      {
        prompt: "The story ends on Christmas Eve. Imagine it is Christmas morning and Della writes Jim a short note to leave next to his coffee. Write her note in three or four sentences.",
        answer: "Dear Jim, I keep looking at the combs, and I don’t feel sad anymore. You gave up your father’s watch for me, and I know what that watch meant to you. When my hair grows back, I will wear the combs every day, and one day we will buy a watch for the chain. Merry Christmas to the wisest man I know. Your Dell."
      }
    ]
  },
  {
    title: "Social Issues",
    firstNumber: 4,
    lines: 4,
    questions: [
      {
        prompt: "Della believes she must buy Jim a present even though they are very poor. Do people today feel too much pressure to spend money on gifts? Explain your view.",
        answer: "I think many people do feel too much pressure. Stores and social media make it seem like love is measured by how expensive a present is. Della cries because $1.87 is not enough, even though Jim would love her without any gift. A small, thoughtful present or a kind act can mean as much as an expensive one."
      },
      {
        prompt: "Della and Jim each give up something important for the other. Is it always good to sacrifice for someone you love? When could sacrificing too much be a problem?",
        answer: "Sacrifice can show real love, like it does for Della and Jim. But it can be a problem if one person always gives things up and the other never does, or if someone gives up something they really need. Della and Jim’s sacrifice works because it goes both ways and comes from love, not pressure. Healthy relationships need both people to care for each other."
      }
    ]
  }
];

function ClassMaterialSheet({ withAnswers }: { withAnswers: boolean }) {
  return <article className="sg-sheet ransom-story-sheet">
    <h3 className="sg-sheet-title">The Gift of the Magi</h3>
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

export type GiftOfTheMagiLesson = "Class Material" | "Situational Irony";

export function GiftOfTheMagiClassMaterial({ lesson = "Class Material", onPrint }: {
  lesson?: GiftOfTheMagiLesson;
  onPrint: (sheet: "questions" | "answers") => void;
}) {
  const { exerciseSheet, selectSheet } = useExerciseSheet(`The Gift of the Magi ${lesson}`);
  const Sheet = lesson === "Class Material" ? ClassMaterialSheet : GiftOfTheMagiSituationalIronySheet;
  return <section id="selected-material" className="full-material seventh-grade-material ransom-class-material" aria-label={`The Gift of the Magi · ${lesson}`}>
    <style media="print">{`@page { size: A4 portrait; margin: 16mm 17mm; }`}</style>
    <div className="material-title-row">
      <div><span>THE GIFT OF THE MAGI · O. HENRY</span><h2>{lesson}</h2></div>
      <button type="button" onClick={() => onPrint(exerciseSheet)}>{exerciseSheet === "questions" ? "Print questions" : "Print answers"}</button>
    </div>
    <ShortStoryExerciseTabs exerciseSheet={exerciseSheet} selectSheet={selectSheet}
      questions={<Sheet withAnswers={false} />} answers={<Sheet withAnswers />} />
  </section>;
}
