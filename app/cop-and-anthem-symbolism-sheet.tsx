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

const symbols = [
  { symbol: "The dead leaf", story: "It falls in Soapy’s lap while he sits on his bench.", meaning: "A warning that winter is coming and Soapy’s time is running out", example: true },
  { symbol: "Soapy’s old shoes and trousers", story: "The head waiter sees them and throws Soapy out of the restaurant.", meaning: "His poverty, and how people judge him before they know him", example: false },
  { symbol: "The Island", story: "Soapy wants to spend three months in jail there, with food and a bed.", meaning: "Safety and comfort, but also giving up his freedom and his future", example: false },
  { symbol: "The iron fence", story: "Soapy stands against it, outside the church, while the music plays.", meaning: "What keeps him apart from a better life; it can also remind us of jail bars", example: false },
  { symbol: "The anthem", story: "Soapy hears it from the old church and wants to change his life.", meaning: "Hope, his happier past, and the better person he could still become", example: false }
];

export function CopAndAnthemSymbolismSheet({ withAnswers }: { withAnswers: boolean }) {
  const key = (text: string) => withAnswers ? <mark className="answer"><strong>{text}</strong></mark> : null;
  return <article className="sg-sheet ransom-irony-sheet after-twenty-irony-sheet">
    <h3 className="sg-sheet-title">Symbolism</h3>
    <p className="byline">The Cop and the Anthem · O. Henry · {withAnswers ? "Teacher Key" : "Student Worksheet"}</p>
    {!withAnswers && <p className="details">Name: _________________________　 Date: __________________</p>}
    <section className="irony-scene">
      <p><strong>Symbol</strong> = an object, place, or sound that also stands for a bigger idea.</p>
      <ul>
        <li><strong>Everyday example:</strong> A wedding ring is jewelry, but it also stands for love and a promise.</li>
        <li><strong>Test question:</strong> “Does this thing mean more than what it is?”</li>
      </ul>
      <p><strong>Common mix-up – Not every object is a symbol.</strong> A symbol connects to a bigger idea.</p>
      <ul>
        <li><strong>Just an object:</strong> A girl puts on a coat because it is cold.</li>
        <li><strong>Symbol:</strong> A girl wears her grandfather’s old coat whenever she needs to feel brave.</li>
      </ul>

      <h4>Activities</h4>
      <ol>
        <li className="question"><p><strong>Symbol or just an object?</strong> Write the answer next to each example.</p>
          <p>a. A boy buys a new pencil before a test. {key("Just an object (he only needs it to write)") ?? "______________________"}</p>
          <p>b. Every year, a team gives the same old cap to its new captain. {key("Symbol (the cap stands for leadership and trust)") ?? "______________________"}</p></li>
        <li className="question"><p><strong>Symbol chart.</strong> Fill in the right column. The first one is done for you.</p>
          <table>
            <colgroup><col style={{ width: "24%" }} /><col style={{ width: "36%" }} /><col style={{ width: "40%" }} /></colgroup>
            <thead><tr><th>Symbol</th><th>In the story</th><th>What it could stand for</th></tr></thead>
            <tbody>
              {symbols.map(({ symbol, story, meaning, example }) => <tr key={symbol}>
                <td><strong>{symbol}</strong></td><td>{story}</td>
                <td>{example ? meaning : key(meaning)}</td>
              </tr>)}
            </tbody>
          </table></li>
        <li className="question"><p><strong>A symbol can change.</strong> What does the Island mean to Soapy at each point in the story?</p>
          <table>
            <colgroup><col style={{ width: "50%" }} /><col style={{ width: "50%" }} /></colgroup>
            <thead><tr><th>Before he hears the anthem</th><th>After he hears the anthem</th></tr></thead>
            <tbody><tr>
              <td style={{ height: 80 }}>{key("A safe, warm place with food and a bed. It is what he wants most.")}</td>
              <td>{key("The end of his new plan. It takes away his chance to find work and start again.")}</td>
            </tr></tbody>
          </table></li>
        <li className="question"><p><strong>Key line.</strong> Soapy had known the anthem “in the days when his life contained such things as mothers and roses and ambitions.”</p>
          <Prompt withAnswers={withAnswers} lines={3} question="What does this line tell us about Soapy’s past? Why does the anthem mean more to him than just music?"
            answer="Soapy once had a family, beautiful things, and goals. The anthem brings back that time, so it reminds him of the person he used to be and makes him want to be that person again." /></li>
        <li className="question"><p><strong>Your turn.</strong></p>
          <Prompt withAnswers={withAnswers} question="Choose one object that could be a symbol in your own life. What does it stand for?"
            answer="My old soccer shoes are a symbol of hard work, because I wore them every day the year I finally made the team. (Check that the student names an object and a bigger idea.)" /></li>
      </ol>

      <h4>Discussion questions</h4>
      <ol>
        <li className="question"><Prompt withAnswers={withAnswers} question="The title names two things: the cop and the anthem. What could each one stand for?"
          answer="The cop could stand for the law, or for a society that judges people by how they look. The anthem could stand for hope and a second chance. At the end, the two meet, and the cop wins." /></li>
        <li className="question"><Prompt withAnswers={withAnswers} question="Which symbol in the chart is the most important to the story? Why?"
          answer="Answers vary. Many students will choose the anthem, because it is what makes Soapy want to change. The Island is also a good choice, because he wants it all night and gets it only when he no longer wants it." /></li>
      </ol>

      <h4>Check for understanding</h4>
      <Prompt withAnswers={withAnswers} question="Choose one symbol from the story. In one sentence, explain what it is and what it stands for."
        answer="The anthem is church music that Soapy hears at night, and it stands for his hope of becoming a better person." />
    </section>
    {withAnswers && <aside className="irony-teaching-note"><strong>Teaching note</strong> Suggested timing: symbol or object (4 min) · symbol chart (10) · the Island before and after (5) · key line and your turn (8) · discussion and check (10). Accept other meanings for a symbol if the student supports them with the story.</aside>}
  </article>;
}
