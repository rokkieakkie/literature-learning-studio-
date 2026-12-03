import type { ReactNode } from "react";

function Lines({ count = 2 }: { count?: number }) {
  return <div aria-hidden="true">{Array.from({ length: count }, (_, i) => <div className="line" key={i} />)}</div>;
}

function Answer({ text }: { text: ReactNode }) {
  return <p className="answer-response"><span className="answer-label">Sample answer · </span><mark className="answer"><strong>{text}</strong></mark></p>;
}

function Prompt({ withAnswers, question, answer, lines = 2 }: { withAnswers: boolean; question: ReactNode; answer: ReactNode; lines?: number }) {
  return <>
    <p><em>{question}</em></p>
    {withAnswers ? <Answer text={answer} /> : <Lines count={lines} />}
  </>;
}

const clues = [
  { clue: "The policeman “suddenly slowed his walk” when he reached the doorway.", hint: "Something about this man caught the officer’s attention." },
  { clue: "“The man in the doorway struck a match and lit his cigar. The light showed a pale, square-jawed face with keen eyes, and a little white scar near his right eyebrow.”", hint: "The match lights Bob’s face, which is exactly when Jimmy recognizes him (confirmed in the note)." },
  { clue: "“Until five years ago,” said the policeman. “It was torn down then.”", hint: "The officer knows this street’s history well, as a New Yorker like Jimmy would." },
  { clue: "“His scarfpin was a large diamond, oddly set” and a watch “set with small diamonds.”", hint: "Bob has a lot of money, and the reader may wonder how he got it." },
  { clue: "“I’ve had to compete with some of the sharpest wits going to get my pile.”", hint: "Bob’s success may not have been honest." },
  { clue: "The policeman never says his own name, even when Bob talks about Jimmy.", hint: "The officer has a reason to hide who he is." },
  { clue: "“Going to call time on him sharp?”", hint: "The officer wants to know how long Bob will stay, perhaps so someone else can come." },
  { clue: "The tall man’s coat has its “collar turned up to his ears.”", hint: "He is hiding his face, a hint that he is not who he says he is." },
  { clue: "“You’ve changed lots, Jimmy. I never thought you were so tall by two or three inches.”", hint: "The second man may not be Jimmy at all." }
];

const reversals = [
  { expected: "Two old friends have a happy reunion after twenty years.", actual: "One friend arrests the other." },
  { expected: "Keeping the promise will bring Bob joy.", actual: "Keeping the promise is exactly what gets Bob caught." },
  { expected: "The successful man from the West has done well, and the “plodder” Jimmy has done poorly.", actual: "Jimmy is an honest police officer, and Bob is a wanted criminal." },
  { expected: "The friendly policeman is a stranger passing by.", actual: "The policeman is Jimmy." },
  { expected: "The tall man who arrives is Jimmy.", actual: "He is a plainclothes officer sent by Jimmy." }
];

export function AfterTwentyYearsForeshadowingSheet({ withAnswers }: { withAnswers: boolean }) {
  return <article className="sg-sheet ransom-irony-sheet after-twenty-irony-sheet">
    <h3 className="sg-sheet-title">Foreshadowing</h3>
    <p className="byline">After Twenty Years · O. Henry · {withAnswers ? "Teacher Key" : "Student Worksheet"}</p>
    {!withAnswers && <p className="details">Name: _________________________　 Date: __________________</p>}
    <section className="irony-scene">
            <p><strong>Foreshadowing</strong> = clues early in a story that hint at what will happen later.</p>
      <ul>
        <li><strong>Everyday example:</strong> In the first scene of a picnic story, dark clouds gather. Later, it pours.</li>
        <li><strong>Test question:</strong> “Does this detail make more sense after I know the ending?”</li>
      </ul>
      <p><strong>Common mix-up – Foreshadowing is not a flashback.</strong> A flashback goes back to the past. Foreshadowing points forward to the future. Same detail, different order:</p>
      <table>
        <thead><tr><th>Version</th><th>When the reader learns about the flat tire</th><th>What it is</th></tr></thead>
        <tbody>
          <tr><td>“Mina noticed her bike’s front tire looked a little flat, but she rode to school anyway.” <em>(Later, the tire goes flat.)</em></td><td><strong>Before</strong> the trouble</td><td><strong>Foreshadowing:</strong> the reader gets a hint and can guess what is coming.</td></tr>
          <tr><td>“After her tire went flat halfway to school, Mina remembered that it had looked a little low that morning.”</td><td><strong>After</strong> the trouble</td><td><strong>Flashback:</strong> the story looks back to explain what already happened.</td></tr>
        </tbody>
      </table>

      <h4>Activities</h4>
      <ol>
        <li className="question"><p><strong>Predict.</strong> Read only the first paragraph of the story.</p>
          <Prompt withAnswers={withAnswers} question="A policeman walks his beat at night. What kind of story do you expect? Why?"
            answer="I expect a crime or mystery story, because a policeman is checking doors on a dark, empty street at night. (Accept any prediction with a reason.)" /></li>
        <li className="question"><p><strong>Learn the term.</strong> Read the definition and the picnic example above.</p>
          <Prompt withAnswers={withAnswers} question="Write one example of foreshadowing from a movie, a book, or your own life."
            answer="In a movie, a character says, “Nothing can go wrong now,” just before everything goes wrong. (Check that the detail comes before the event.)" /></li>
        <li className="question"><p><strong>Read and pause.</strong> Read the story. Stop right after “Is that you, Jimmy Wells?”</p>
          <Prompt withAnswers={withAnswers} question="Do you think this man is really Jimmy? Why or why not?"
            answer="No. He keeps his collar turned up to hide his face, and later Bob says Jimmy seems taller than he remembered. (Accept “yes” with a reason.)" /></li>
        <li className="question"><p><strong>Clue hunt.</strong> Finish the story, then reread the first conversation between Bob and the policeman.</p>
          <Prompt withAnswers={withAnswers} question="Find one clue that hints at the ending. Write the clue and what it hints at."
            answer="Clue: Bob strikes a match and lights his cigar. It hints at: the light shows Bob’s face, which is when Jimmy recognizes him. (Any clue from the clue bank is correct.)" /></li>
      </ol>

      <h4>Clue bank</h4>
      <p>{withAnswers ? "Clues 2 and 6 are the strongest; make sure every student sees them." : "Here are nine clues from the story. For each one, write what it hints at."}</p>
      <table className="clue-bank-table">
        <colgroup><col style={{ width: "6%" }} /><col style={{ width: "40%" }} /><col style={{ width: "54%" }} /></colgroup>
        <thead><tr><th>#</th><th>Clue from the story</th><th>What it hints at</th></tr></thead>
        <tbody>
          {clues.map(({ clue, hint }, index) => <tr key={clue}>
            <td>{index + 1}</td><td>{clue}</td>
            <td>{withAnswers ? <mark className="answer"><strong>{hint}</strong></mark> : null}</td>
          </tr>)}
        </tbody>
      </table>

      <h4>Discussion questions</h4>
      <ol>
        <li className="question"><Prompt withAnswers={withAnswers} question="Why does O. Henry tell the story without showing the policeman’s thoughts?"
          answer="If we could hear his thoughts, we would know he is Jimmy, and there would be no surprise." /></li>
        <li className="question"><Prompt withAnswers={withAnswers} question="Did the ending feel fair or like a trick? Which clue made it feel fair?"
          answer="Fair, because the match scene shows Jimmy had a chance to see Bob’s face. The ending explains a detail we already saw." /></li>
      </ol>

      <h4>Check for understanding</h4>
      <Prompt withAnswers={withAnswers} question="Write one clue that foreshadows the ending, and explain what it hints at."
        answer="Any clue from the clue bank with a matching explanation. For example: “The match lights up Bob’s face, which is when Jimmy recognizes him.”" />
    </section>
    {withAnswers && <aside className="irony-teaching-note"><strong>Teaching note</strong> Teach this before Situational Irony: foreshadowing plants the clues that the ironic ending pays off. Suggested timing: predict (5 min) · learn the term (5) · read the story (12) · clue hunt (10) · discussion and check (5).</aside>}
  </article>;
}

export function AfterTwentyYearsSituationalIronySheet({ withAnswers }: { withAnswers: boolean }) {
  return <article className="sg-sheet ransom-irony-sheet after-twenty-irony-sheet">
    <h3 className="sg-sheet-title">Situational Irony</h3>
    <p className="byline">After Twenty Years · O. Henry · {withAnswers ? "Teacher Key" : "Student Worksheet"}</p>
    {!withAnswers && <p className="details">Name: _________________________　 Date: __________________</p>}
    <section className="irony-scene">
            <p><strong>Situational irony</strong> = what happens is the opposite of what the characters or readers reasonably expect.</p>
      <ul>
        <li><strong>Everyday example:</strong> A fire station burns down.</li>
        <li><strong>Test question:</strong> “What did we expect? What happened instead? Are they opposites?”</li>
      </ul>
      <p><strong>Common mix-up – Irony is not just bad luck.</strong> Irony needs a clear expectation that gets reversed.</p>
      <ul>
        <li><strong>Bad luck:</strong> It rains on your picnic day.</li>
        <li><strong>Irony:</strong> A weather forecaster tells everyone Saturday will be sunny, so he plans an outdoor party for that day. It pours.</li>
      </ul>

      <h4>Activities</h4>
      <ol>
        <li className="question"><p><strong>Irony or bad luck?</strong> Write the answer next to each example.</p>
          <p>a. A police station gets robbed. {withAnswers ? <mark className="answer"><strong>Irony (a place meant to stop crime becomes the victim)</strong></mark> : "______________________"}</p>
          <p>b. It rains on the day of your class picnic. {withAnswers ? <mark className="answer"><strong>Bad luck (nobody expected sunshine for a special reason)</strong></mark> : "______________________"}</p></li>
        <li className="question"><p><strong>Expected vs. actual.</strong> Fill in the right column.</p>
          <table>
            <thead><tr><th>What Bob and the reader expect</th><th>What actually happens</th></tr></thead>
            <tbody>
              {reversals.map(({ expected, actual }) => <tr key={expected}>
                <td>{expected}</td>
                <td>{withAnswers ? <mark className="answer"><strong>{actual}</strong></mark> : null}</td>
              </tr>)}
            </tbody>
          </table></li>
        <li className="question"><p><strong>Key line.</strong> The tall man says, “It sometimes changes a good man into a bad one.”</p>
          <Prompt withAnswers={withAnswers} question="Which man does this describe? Why does the speaker say it?"
            answer="It describes Bob. In twenty years, he changed from Jimmy’s loyal friend into a wanted criminal. The officer says it as a reply to Bob, who just said twenty years is not long enough to change a man’s nose." /></li>
      </ol>

      <h4>Discussion questions</h4>
      <ol>
        <li className="question"><Prompt withAnswers={withAnswers} question="Bob kept his promise, and Jimmy kept his promise too. How is each man’s way of keeping it different?"
          answer="Bob kept it out of loyalty to a friend. Jimmy showed up as promised but stayed loyal to his duty as an officer." /></li>
        <li className="question"><Prompt withAnswers={withAnswers} question="Which is more surprising: that the policeman is Jimmy, or that Bob is a criminal? Why?"
          answer="Answers vary. Many students say the policeman, because the clues about Bob’s money are easier to notice." /></li>
      </ol>

      <h4>Check for understanding</h4>
      <Prompt withAnswers={withAnswers} question="In one sentence, what is the situational irony in “After Twenty Years”?"
        answer="Bob expects a happy reunion with his best friend, but that friend recognizes him as a wanted man and has him arrested." />
    </section>
    {withAnswers && <aside className="irony-teaching-note"><strong>Teaching note</strong> Teach this after Foreshadowing: situational irony is the surprise the clues prepare. Suggested timing: irony or bad luck (5 min) · expected vs. actual chart (8) · key line (2) · discussion and check (10).</aside>}
  </article>;
}
