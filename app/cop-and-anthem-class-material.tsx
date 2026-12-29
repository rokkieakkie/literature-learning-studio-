"use client";

import { CopAndAnthemSummarySheet } from "./cop-and-anthem-summary-sheet";
import { CopAndAnthemSymbolismSheet } from "./cop-and-anthem-symbolism-sheet";
import { ShortStoryExerciseTabs, useExerciseSheet } from "./short-story-exercise-tabs";

const sections = [
  {
    title: "Critical Thinking",
    firstNumber: 1,
    lines: 4,
    questions: [
      {
        prompt: "Soapy could get a bed and food from a charity, but he would rather go to jail. Why? Do you think his reason makes sense?",
        answer: "Soapy thinks charity costs him his pride. He believes a person must pay “in humiliation of spirit” for every free bed or meal, because charities make him take a bath and ask him personal questions. In jail, he thinks, people leave a gentleman’s private life alone. I understand that he wants respect, but I do not think it makes sense, because jail takes away his freedom, and that is worth more."
      },
      {
        prompt: "Outside the church, Soapy decides to find work and change his life. If the policeman had not come, would he really have changed? Use one detail from the story to explain your thinking.",
        answer: "I think he might have changed, because he already had a real plan. He remembered that a fur importer once offered him a job as a driver, and he decided to find him the next day. Before that night, he only planned how to get into jail. Having a clear first step shows that he was serious. (Accept “no” with a reason, such as how quickly his mood changed.)"
      }
    ]
  },
  {
    title: "Creative Writing",
    firstNumber: 3,
    lines: 5,
    questions: [
      {
        prompt: "At the police court, the Magistrate says only one sentence. Imagine Soapy is allowed to speak first. Write what he says in three or four sentences.",
        answer: "Your Honor, last night I broke a window, ate a dinner I could not pay for, and took a man’s umbrella, and nobody arrested me. Then I stood outside a church and listened to the music, and that is why I am here. Yesterday I wanted three months on the Island more than anything. Today I want only one morning, so I can go downtown and ask for a job."
      }
    ]
  },
  {
    title: "Social Issues",
    firstNumber: 4,
    lines: 4,
    questions: [
      {
        prompt: "The policeman arrests Soapy when he is only standing outside a church. Is it fair to judge people by how they look? Explain your view.",
        answer: "I do not think it is fair. Soapy told the officer he was doing “nothin’,” and it was true, but he was arrested anyway, probably because he looked poor. The well-dressed man admitted that he had picked up the umbrella in a restaurant, but the policeman never questioned him. Police should look at what people do, not at what they wear."
      },
      {
        prompt: "For Soapy, jail is the best place to spend the winter. What does this say about how his city treats homeless people? What could a city do better?",
        answer: "It shows that the city does not give homeless people enough good choices. If jail feels better than a shelter, then something is wrong with the help people are offered. A city could open warm shelters that treat people with respect and help them find jobs. Then someone like Soapy could get help before he thinks about breaking the law."
      }
    ]
  }
];

function ClassMaterialSheet({ withAnswers }: { withAnswers: boolean }) {
  return <article className="sg-sheet ransom-story-sheet">
    <h3 className="sg-sheet-title">The Cop and the Anthem</h3>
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

export type CopAndAnthemLesson = "Class Material" | "Summary Writing" | "Symbolism";

export function CopAndAnthemClassMaterial({ lesson = "Class Material", onPrint }: {
  lesson?: CopAndAnthemLesson;
  onPrint: (sheet: "questions" | "answers") => void;
}) {
  const { exerciseSheet, selectSheet } = useExerciseSheet(`The Cop and the Anthem ${lesson}`);
  const Sheet = lesson === "Class Material" ? ClassMaterialSheet : lesson === "Symbolism" ? CopAndAnthemSymbolismSheet : CopAndAnthemSummarySheet;
  return <section id="selected-material" className="full-material seventh-grade-material ransom-class-material" aria-label={`The Cop and the Anthem · ${lesson}`}>
    <style media="print">{`@page { size: A4 portrait; margin: 16mm 17mm; }`}</style>
    <div className="material-title-row">
      <div><span>THE COP AND THE ANTHEM · O. HENRY</span><h2>{lesson}</h2></div>
      <button type="button" onClick={() => onPrint(exerciseSheet)}>{exerciseSheet === "questions" ? "Print questions" : "Print answers"}</button>
    </div>
    <ShortStoryExerciseTabs exerciseSheet={exerciseSheet} selectSheet={selectSheet}
      questions={<Sheet withAnswers={false} />} answers={<Sheet withAnswers />} />
  </section>;
}
