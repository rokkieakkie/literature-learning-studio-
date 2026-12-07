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

const reversals = [
  { expected: "Della’s gift, the platinum chain, will make Jim’s gold watch even better.", actual: "Jim has already sold the watch, so the chain has nothing to hold." },
  { expected: "Jim’s gift, the tortoise-shell combs, will be perfect for Della’s long hair.", actual: "Della has already sold her hair, so she cannot wear the combs." },
  { expected: "Each person’s sacrifice will make the other happy on Christmas.", actual: "Each sacrifice makes the other person’s gift useless." },
  { expected: "Jim will be angry or upset when he sees Della’s short hair.", actual: "Jim loves her just the same; he is only shocked because of the combs." },
  { expected: "The narrator will call them foolish for wasting their treasures.", actual: "The narrator calls them the wisest gift-givers of all, “the magi.”" }
];

export function GiftOfTheMagiSituationalIronySheet({ withAnswers }: { withAnswers: boolean }) {
  return <article className="sg-sheet ransom-irony-sheet after-twenty-irony-sheet">
    <h3 className="sg-sheet-title">Situational Irony</h3>
    <p className="byline">The Gift of the Magi · O. Henry · {withAnswers ? "Teacher Key" : "Student Worksheet"}</p>
    {!withAnswers && <p className="details">Name: _________________________　 Date: __________________</p>}
    <section className="irony-scene">
      <p><strong>Situational irony</strong> = what happens is the opposite of what the characters or readers reasonably expect.</p>
      <ul>
        <li><strong>Everyday example:</strong> A fire station burns down.</li>
        <li><strong>Test question:</strong> “What did we expect? What happened instead? Are they opposites?”</li>
      </ul>
      <p><strong>Common mix-up – Irony is not just bad luck.</strong> Irony needs a clear expectation that gets reversed.</p>
      <ul>
        <li><strong>Bad luck:</strong> You lose your wallet on the way to buy a present.</li>
        <li><strong>Irony:</strong> You save all year to buy your friend a new phone case, and on the same day your friend trades in that phone for a new one.</li>
      </ul>

      <h4>Activities</h4>
      <ol>
        <li className="question"><p><strong>Irony or bad luck?</strong> Write the answer next to each example.</p>
          <p>a. A man buys an umbrella to stay dry, then leaves it on the bus and gets soaked. {withAnswers ? <mark className="answer"><strong>Bad luck (forgetting it was an accident, not the opposite of a clear plan)</strong></mark> : "______________________"}</p>
          <p>b. A girl secretly practices piano for months to surprise her mom, who has secretly sold the piano to pay for her lessons. {withAnswers ? <mark className="answer"><strong>Irony (the surprise and the sacrifice cancel each other out)</strong></mark> : "______________________"}</p></li>
        <li className="question"><p><strong>Expected vs. actual.</strong> Fill in the right column.</p>
          <table>
            <thead><tr><th>What Della, Jim, and the reader expect</th><th>What actually happens</th></tr></thead>
            <tbody>
              {reversals.map(({ expected, actual }) => <tr key={expected}>
                <td>{expected}</td>
                <td>{withAnswers ? <mark className="answer"><strong>{actual}</strong></mark> : null}</td>
              </tr>)}
            </tbody>
          </table></li>
        <li className="question"><p><strong>Key line.</strong> Jim says, “Let’s put our Christmas presents away and keep ’em a while. They’re too nice to use just at present.”</p>
          <Prompt withAnswers={withAnswers} question="Why does Jim smile instead of getting upset? What does this line show about him?"
            answer="Jim smiles because he sees the joke: both of them gave up their treasure, so neither gift can be used. Instead of feeling sad, he treats the gifts as something to keep. It shows he cares more about Della’s love than about the watch or the chain." /></li>
      </ol>

      <h4>Discussion questions</h4>
      <ol>
        <li className="question"><Prompt withAnswers={withAnswers} question="The irony makes both gifts useless. Does that mean the gifts were wasted? Why or why not?"
          answer="No. The objects are useless for now, but the gifts prove how much each person loves the other. That love is the real gift, and it is not wasted." /></li>
        <li className="question"><Prompt withAnswers={withAnswers} question="Early in the story, O. Henry says the Youngs took “a mighty pride” in two things: Jim’s gold watch and Della’s hair. How does this detail set up the ironic ending?"
          answer="It shows these are their two greatest treasures, so we never expect either of them to give one up. Because we know how much they matter, it is surprising and moving when each one sells their treasure for the other." /></li>
      </ol>

      <h4>Check for understanding</h4>
      <Prompt withAnswers={withAnswers} question="In one sentence, what is the situational irony in “The Gift of the Magi”?"
        answer="Della sells her hair to buy a chain for Jim’s watch, while Jim sells his watch to buy combs for Della’s hair, so each gift becomes useless." />
    </section>
    {withAnswers && <aside className="irony-teaching-note"><strong>Teaching note</strong> Suggested timing: irony or bad luck (5 min) · expected vs. actual chart (8) · key line (3) · discussion and check (10). Point out that the irony does not make the ending sad: O. Henry uses it to show what the real gift is.</aside>}
  </article>;
}
