"use client";

import { RansomIronySheet } from "./ransom-irony-sheet";
import { ShortStoryExerciseTabs, useExerciseSheet } from "./short-story-exercise-tabs";

const sections = [
  {
    title: "Critical Thinking",
    firstNumber: 1,
    lines: 4,
    questions: [
      {
        prompt: "Sam expects the people of Summit to be searching for Johnny. Which detail makes you doubt Sam’s prediction? What does it suggest?",
        answer: "When Sam looks down from the mountain, the only person he sees is a farmer plowing with his mule. I would expect the farmer to leave his work and join the search if the whole town were worried about Johnny. Sam tells himself that people may not have noticed the boy is missing yet. That excuse makes me wonder whether he has also guessed wrong about how much Mr. Dorset will pay."
      },
      {
        prompt: "At the end, whose freedom does the ransom buy? Use one action from the final scene to explain your thinking.",
        answer: "I think the $250 buys Bill’s freedom. When the men bring Johnny home, Johnny wraps himself around Bill’s leg, and his father has to pull him off. Bill asks how long Mr. Dorset can hold on to Johnny because he needs a head start. By the time Sam catches up with him, Bill is already a mile and a half out of town. He runs like someone who has just escaped."
      }
    ]
  },
  {
    title: "Creative Writing",
    firstNumber: 3,
    lines: 5,
    questions: [
      {
        prompt: "Imagine Mr. Dorset opens the door at midnight and says, “I’ll take Johnny back tomorrow morning.” What happens next? Write three or four sentences showing how Johnny and Bill react.",
        answer: "As the door swung shut, Johnny caught Bill by the sleeve just as he was edging off the porch. “Old Hank, you can be my horse all the way back to the cave,” he said, reaching for Bill’s belt as if it were a pair of reins. Bill dropped to his knees, slipped another fifty dollars under the door, and held his breath. When the money slid back out, he sighed and told Johnny to climb on."
      }
    ]
  },
  {
    title: "Social Issues",
    firstNumber: 4,
    lines: 4,
    questions: [
      {
        prompt: "Mr. Dorset hints that the neighbors are glad Johnny is gone. How could the town help keep Johnny safe and still take his neighbors’ complaints seriously?",
        answer: "I think the neighbors should help look for Johnny, even if some of them have good reasons to be angry with him. While he is missing, a neighbor who saw which way the buggy went could help bring him home safely. Once he is back, the people he has hurt deserve a chance to tell him what happened from their side. His father could help him listen and ask each person what he could do to make things right."
      },
      {
        prompt: "Imagine a newspaper headline reads, “Troublemaker Gives Kidnappers a Terrible Night.” Who might readers blame? Rewrite the headline to give a fairer account.",
        answer: "The word “troublemaker” made me picture Johnny doing something wrong before I even noticed the word “kidnappers.” A reader might end up feeling sorry for Bill and forget that he and Sam chose to take the boy. I would write, “Two Men Kidnap Local Boy, Then Pay His Father $250 to Take Him Back.” That headline still captures the strange ending and makes clear who started the trouble."
      }
    ]
  }
];

function ClassMaterialSheet({ withAnswers }: { withAnswers: boolean }) {
  return <article className="sg-sheet ransom-story-sheet">
    <h3 className="sg-sheet-title">The Ransom of Red Chief</h3>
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

export function RansomClassMaterial({ lesson = "Class Material", onPrint }: {
  lesson?: "Class Material" | "Situational & Dramatic Irony";
  onPrint: (sheet: "questions" | "answers") => void;
}) {
  const { exerciseSheet, selectSheet } = useExerciseSheet(`The Ransom of Red Chief ${lesson}`);
  const Sheet = lesson === "Class Material" ? ClassMaterialSheet : RansomIronySheet;
  return <section id="selected-material" className="full-material seventh-grade-material ransom-class-material" aria-label={`The Ransom of Red Chief · ${lesson}`}>
    <style media="print">{`@page { size: A4 portrait; margin: 16mm 17mm; }`}</style>
    <div className="material-title-row">
      <div><span>THE RANSOM OF RED CHIEF · O. HENRY</span><h2>{lesson}</h2></div>
      <button type="button" onClick={() => onPrint(exerciseSheet)}>{exerciseSheet === "questions" ? "Print questions" : "Print answers"}</button>
    </div>
    <ShortStoryExerciseTabs exerciseSheet={exerciseSheet} selectSheet={selectSheet}
      questions={<Sheet withAnswers={false} />} answers={<Sheet withAnswers />} />
  </section>;
}
