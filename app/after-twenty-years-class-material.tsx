"use client";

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

const scenes = [
  {
    title: "Under the drug store lights",
    context: "Bob has waited twenty years and travelled a thousand miles to see Jimmy again. Then the tall man says:",
    quotation: "“You’ve been under arrest for ten minutes, ‘Silky’ Bob.”",
    questions: [
      {
        prompt: "What does Bob expect to happen at ten o’clock? What actually happens? Include who comes to meet him.",
        answer: "Bob expects a happy reunion and a long talk with his old friend. Instead, Jimmy recognizes him as a wanted man and sends another officer to arrest him."
      },
      {
        prompt: "Bob is proud that he kept his promise. How does keeping that promise lead to his arrest? Explain the situational irony.",
        answer: "Because Bob kept the appointment, he stood in the doorway where Jimmy, a police officer, could see his face. His loyalty to the promise is exactly what gets him caught."
      }
    ]
  },
  {
    title: "In the hardware store doorway",
    context: "Early in the story, while Bob talks to the policeman, O. Henry writes:",
    quotation: "“The man in the doorway struck a match and lit his cigar.”",
    questions: [
      {
        prompt: "Read Jimmy’s note at the end again. Why does this small action turn out to be important?",
        answer: "The match lights up Bob’s face. Jimmy says that is the moment he saw Bob was the man wanted in Chicago."
      },
      {
        prompt: "Find one more clue in the first conversation that hints the policeman is Jimmy. Quote it and explain what it hints at.",
        answer: "The policeman knows the restaurant was torn down “five years ago,” so he knows this street well, as Jimmy would. He also never tells Bob his own name."
      }
    ]
  }
];

const transfer = [
  {
    prompt: "Dana hides her brother’s birthday present in the one closet he never opens. On his birthday, he opens that closet to hide a surprise gift for her. Which kind of irony is this? What detail proves it?",
    answer: "Situational irony. Dana chooses the closet because her brother never opens it, but he opens it on the very day she wants it to stay secret."
  },
  {
    prompt: "A story ends with a surprise snow day. Write two opening sentences that foreshadow the ending without giving it away.",
    answer: "Sample: Mr. Kim told the class the test would happen “no matter what.” Outside, the sky had turned a strange, heavy gray, and the radio was talking about the weather again."
  }
];

function IronyQuestion({ number, prompt, answer, withAnswers }: {
  number: number;
  prompt: string;
  answer: string;
  withAnswers: boolean;
}) {
  return <div className="question">
    <p><strong>{number}.</strong> {prompt}</p>
    {withAnswers ? <p className="answer-response"><mark className="answer"><strong>{answer}</strong></mark></p> :
      <div aria-hidden="true"><div className="line" /><div className="line" /></div>}
  </div>;
}

function IronySheet({ withAnswers }: { withAnswers: boolean }) {
  return <article className="sg-sheet ransom-irony-sheet">
    <h3 className="sg-sheet-title">Situational Irony &amp; Foreshadowing</h3>
    <p className="byline">After Twenty Years · O. Henry · {withAnswers ? "Teacher Key" : "Student Worksheet"}</p>
    {!withAnswers && <p className="details">Name: _________________________　 Date: __________________</p>}
    <dl className="irony-definitions">
      <div><dt>Situational irony</dt><dd>What actually happens reverses what we reasonably expect. Compare the expected outcome with the actual outcome.</dd></div>
      <div><dt>Foreshadowing</dt><dd>Clues early in a story hint at what will happen later. They often make sense only when you reach the ending.</dd></div>
    </dl>
    {scenes.map((scene, index) => <section key={scene.title} className="irony-scene">
      <h4>{scene.title}</h4>
      <p>{scene.context}</p>
      <blockquote>{scene.quotation}</blockquote>
      {scene.questions.map((question, offset) => <IronyQuestion key={question.prompt} number={index * 2 + offset + 1} {...question} withAnswers={withAnswers} />)}
    </section>)}
    <section className="irony-scene">
      <h4>Try it with two new scenes</h4>
      {transfer.map((question, index) => <IronyQuestion key={question.prompt} number={index + 5} {...question} withAnswers={withAnswers} />)}
    </section>
    {withAnswers && <aside className="irony-teaching-note"><strong>Discussion</strong> After students finish, read the first conversation aloud a second time. Ask them to raise a hand at every line that sounds different now that they know the policeman is Jimmy.</aside>}
  </article>;
}

export type AfterTwentyYearsLesson = "Class Material" | "Situational Irony & Foreshadowing";

export function AfterTwentyYearsClassMaterial({ lesson = "Class Material", onPrint }: {
  lesson?: AfterTwentyYearsLesson;
  onPrint: (sheet: "questions" | "answers") => void;
}) {
  const { exerciseSheet, selectSheet } = useExerciseSheet(`After Twenty Years ${lesson}`);
  const Sheet = lesson === "Class Material" ? ClassMaterialSheet : IronySheet;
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
