import type { ReactNode } from "react";

function Lines({ count = 2 }: { count?: number }) {
  return <div aria-hidden="true">{Array.from({ length: count }, (_, i) => <div className="line" key={i} />)}</div>;
}

function Answer({ text }: { text: ReactNode }) {
  return <p className="answer-response"><span className="answer-label">Answer · </span><mark className="answer"><strong>{text}</strong></mark></p>;
}

function Fill({ withAnswers, answer, lines = 1 }: { withAnswers: boolean; answer: ReactNode; lines?: number }) {
  return withAnswers ? <Answer text={answer} /> : <Lines count={lines} />;
}

// Events in story order. Students see them in the mixed order below and number them.
const events = [
  { text: "Soapy sees that winter is coming and decides to get arrested so he can spend three months in jail on the Island.", key: true },
  { text: "A dead leaf falls into Soapy’s lap.", key: false },
  { text: "Soapy imagines ordering roast duck and a cigar.", key: false },
  { text: "At a fancy restaurant, the head waiter sees Soapy’s old clothes and throws him out before he can order.", key: true },
  { text: "Soapy breaks a shop window with a stone, but the policeman chases another man.", key: true },
  { text: "Soapy eats a meal at a cheap restaurant without money, but the waiters just throw him onto the sidewalk.", key: true },
  { text: "Soapy bothers a young woman, but she is happy to go with him.", key: true },
  { text: "Soapy yells and dances in the street, but the policeman thinks he is a college student celebrating.", key: true },
  { text: "Soapy takes a man’s umbrella, but the man says it might be Soapy’s and walks away.", key: true },
  { text: "Sparrows twitter sleepily under the roofs.", key: false },
  { text: "Outside an old church, Soapy hears an organ playing an anthem and decides to change his life and find a job.", key: true },
  { text: "A policeman arrests Soapy, and the judge gives him three months on the Island.", key: true }
];
const mixed = [4, 10, 0, 7, 1, 11, 5, 2, 8, 3, 9, 6];

const swbst = [
  { label: "Somebody", hint: "Who is the main character?", answer: "Soapy, a homeless man in New York" },
  { label: "Wanted", hint: "What does he want?", answer: "to be arrested so he can spend the winter warm and fed in jail on the Island" },
  { label: "But", hint: "What is the problem?", answer: "every time he breaks the law, something goes wrong and no one arrests him" },
  { label: "So", hint: "What does he do or decide?", answer: "he gives up, and a church anthem makes him decide to change his life and find a job" },
  { label: "Then", hint: "How does it end?", answer: "at that moment a policeman arrests him, and he is sent to the Island for three months" }
];

const model = "In “The Cop and the Anthem” by O. Henry, Soapy, a homeless man in New York, wants to be arrested so he can spend the cold winter in jail on Blackwell’s Island, where he will have food and a warm bed. He tries again and again to break the law: he tries to eat at a restaurant without money, breaks a shop window, bothers a young woman, and acts wildly in the street. Each time, the police ignore him or someone else is blamed. Finally, Soapy hears an organ playing an anthem in an old church and decides to change his life and find a job. At that very moment, a policeman arrests him, and he is sent to the Island for three months.";

export function CopAndAnthemSummarySheet({ withAnswers }: { withAnswers: boolean }) {
  return <article className="sg-sheet ransom-irony-sheet after-twenty-irony-sheet cop-anthem-summary-sheet">
    <h3 className="sg-sheet-title">Writing a Summary</h3>
    <p className="byline">The Cop and the Anthem · O. Henry · {withAnswers ? "Teacher Key" : "Student Worksheet"}</p>
    {!withAnswers && <p className="details">Name: _________________________　 Date: __________________</p>}

    <section className="irony-scene">
      <p><strong>Summary</strong> = a short retelling of a story in your own words. It includes only the most important events, in order, from beginning to end.</p>
      <ul>
        <li><strong>Start</strong> with the title, the author, and the main character.</li>
        <li><strong>Write</strong> in the present tense and in your own words. Do not use quotes or dialogue.</li>
        <li><strong>Include</strong> only key events, and combine similar events into one sentence.</li>
        <li><strong>Finish</strong> with the ending. Do not add your opinion.</li>
      </ul>
    </section>

    <section className="irony-scene">
      <h4>Step 1 – Story basics</h4>
      <ol>
        <li className="question"><p><strong>Main character:</strong></p><Fill withAnswers={withAnswers} answer="Soapy, a homeless man who sleeps on a bench in Madison Square" /></li>
        <li className="question"><p><strong>Setting (place and time):</strong></p><Fill withAnswers={withAnswers} answer="New York City, at the start of winter, over one evening" /></li>
        <li className="question"><p><strong>What does the main character want?</strong></p><Fill withAnswers={withAnswers} answer="To be arrested and sent to jail on the Island for three months, so he has food and a warm bed for the winter" /></li>
      </ol>
    </section>

    <section className="irony-scene">
      <h4>Step 2 – Key events or details?</h4>
      <p>A <strong>key event</strong> changes what happens in the story. A <strong>detail</strong> makes the story interesting but can be left out. Number the events in story order (1–12), then write <strong>K</strong> (key event) or <strong>D</strong> (detail).</p>
      <table>
        <thead><tr><th>Order</th><th>Event</th><th>K or D</th></tr></thead>
        <tbody>
          {mixed.map(index => <tr key={index}>
            <td>{withAnswers ? <mark className="answer"><strong>{index + 1}</strong></mark> : null}</td>
            <td>{events[index].text}</td>
            <td>{withAnswers ? <mark className="answer"><strong>{events[index].key ? "K" : "D"}</strong></mark> : null}</td>
          </tr>)}
        </tbody>
      </table>
    </section>

    <section className="irony-scene">
      <h4>Step 3 – Combine similar events</h4>
      <p>Soapy tries to get arrested six times. A good summary does not list every try in its own sentence. Write <strong>one sentence</strong> that covers all of his tries.</p>
      <Fill withAnswers={withAnswers} lines={2} answer="He tries again and again to break the law, such as eating without paying, breaking a window, and acting wildly in the street, but the police never arrest him." />
    </section>

    <section className="irony-scene">
      <h4>Step 4 – Somebody, Wanted, But, So, Then</h4>
      <table>
        <thead><tr><th>Part</th><th>Question</th><th>Your answer</th></tr></thead>
        <tbody>
          {swbst.map(({ label, hint, answer }) => <tr key={label}>
            <td><strong>{label}</strong></td><td>{hint}</td>
            <td>{withAnswers ? <mark className="answer"><strong>{answer}</strong></mark> : null}</td>
          </tr>)}
        </tbody>
      </table>
    </section>

    <section className="irony-scene">
      <h4>Step 5 – What is wrong with this summary?</h4>
      <blockquote>I think Soapy is very funny. A dead leaf fell in his lap. Then a waiter shouted, “Hey, Con!” Soapy broke a window. Then he took an umbrella. Then he took another umbrella. It was a good story.</blockquote>
      <p><em>Find two problems and explain how to fix them.</em></p>
      <Fill withAnswers={withAnswers} lines={3} answer="It gives an opinion (“very funny,” “a good story”), uses past tense, includes a detail (the leaf) and dialogue (“Hey, Con!”), lists tries one by one instead of combining them, never says what Soapy wants, and leaves out the ending. Fix: name the title, author and goal, combine the tries, use the present tense, and end with the arrest." />
    </section>

    <section className="irony-scene">
      <h4>Step 6 – Write your summary</h4>
      <p>Use your answers from Steps 1–4 to write one paragraph of <strong>at least 100 words</strong>.</p>
      {withAnswers ? <Answer text={<>Model summary (about 125 words): {model}</>} /> : <Lines count={10} />}
      <p><strong>Checklist</strong></p>
      <ul>
        <li>☐ I started with the title, author, and main character.</li>
        <li>☐ I said what the main character wants.</li>
        <li>☐ I combined Soapy’s tries into one or two sentences.</li>
        <li>☐ I used the present tense and my own words, with no quotes.</li>
        <li>☐ I included the ending and did not add my opinion.</li>
      </ul>
    </section>

    {withAnswers && <aside className="irony-teaching-note"><strong>Teaching note</strong> The key lesson is Step 3: students usually list every attempt. Show how the model summary covers six tries in one sentence. Suggested timing: rules (5 min) · Steps 1–2 (12) · Step 3 (5) · Step 4 (8) · Step 5 (5) · Step 6 (15).</aside>}
  </article>;
}
