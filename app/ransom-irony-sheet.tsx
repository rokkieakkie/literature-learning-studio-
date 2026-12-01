const scenes = [
  {
    title: "At Mr. Dorset’s door",
    context: "In their letter, Sam and Bill ask Mr. Dorset for $1,500 to return Johnny. At midnight, Sam describes what he sees:",
    quotation: "“Bill was counting out two hundred and fifty dollars into Dorset’s hand.”",
    questions: [
      {
        prompt: "Who expects to receive the ransom? Who actually receives money? Include both amounts.",
        answer: "Sam and Bill expect Mr. Dorset to pay them $1,500. Instead, Bill pays Mr. Dorset $250 to take Johnny back."
      },
      {
        prompt: "Johnny holds on to Bill’s leg, and Bill runs as soon as he gets free. Whose freedom does the money seem to buy? Explain the situational irony.",
        answer: "It seems to buy Bill’s freedom. He expected to get paid for releasing Johnny. Now he is so eager to leave Johnny behind that he pays for the chance to go."
      }
    ]
  },
  {
    title: "Outside the cave",
    context: "Read these lines in the order O. Henry gives them.",
    quotation: "Sam narrates, “The kid stopped about eight feet behind him.” Then Bill says, “The boy is gone. I have sent him home.”",
    questions: [
      {
        prompt: "Freeze the scene just after Bill speaks. What does Bill believe? What do Sam and the reader already know?",
        answer: "Bill believes Johnny is on his way home. Sam sees Johnny standing just behind Bill. Because Sam tells us this first, we know Johnny is there while Bill is still talking."
      },
      {
        prompt: "Imagine Sam leaves out the first line and we first see Johnny when Bill turns around. How would that change the joke?",
        answer: "We would discover Johnny at the same moment as Bill and share his surprise. In the original, we get to enjoy Bill’s confident speech while we wait for him to turn around."
      }
    ]
  }
];

const transfer = [
  {
    illustration: { src: "", alt: "Mina looks into her schoolbag with a pair of glasses perched on top of her head." },
    prompt: "Mina is looking for her glasses. What can you see that Mina hasn’t noticed? Which kind of irony does that create?",
    answer: "Dramatic irony. We can see the glasses on top of Mina’s head while she is still searching her bag for them."
  },
  {
    prompt: "A class buys a bell to remind everyone to be quiet. By Friday, the bell is the loudest distraction in the library. Which kind of irony is at work? What detail proves it?",
    answer: "Situational irony. The class expects the bell to make the library quieter, but the bell itself creates the most noise."
  }
];

function IronyQuestion({ number, prompt, answer, illustration, withAnswers }: {
  number: number;
  prompt: string;
  answer: string;
  illustration?: { src: string; alt: string };
  withAnswers: boolean;
}) {
  return <div className={illustration ? "question illustrated-question" : "question"}>
    {illustration && (illustration.src
      ? <img src={illustration.src} alt={illustration.alt} width={840} height={560} />
      : <p>{illustration.alt}</p>)}
    <p><strong>{number}.</strong> {prompt}</p>
    {withAnswers ? <p className="answer-response"><mark className="answer"><strong>{answer}</strong></mark></p> :
      <div aria-hidden="true"><div className="line" /><div className="line" /></div>}
  </div>;
}

export function RansomIronySheet({ withAnswers }: { withAnswers: boolean }) {
  return <article className="sg-sheet ransom-irony-sheet">
    <h3 className="sg-sheet-title">Situational &amp; Dramatic Irony</h3>
    <p className="byline">The Ransom of Red Chief · O. Henry · {withAnswers ? "Teacher Key" : "Student Worksheet"}</p>
    {!withAnswers && <p className="details">Name: _________________________　 Date: __________________</p>}
    <dl className="irony-definitions">
      <div><dt>Situational irony</dt><dd>What actually happens reverses what we reasonably expect. Compare the expected outcome with the actual outcome.</dd></div>
      <div><dt>Dramatic irony</dt><dd>The reader knows something a character does not yet know. Compare what each knows at the same moment.</dd></div>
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
    {withAnswers && <aside className="irony-teaching-note"><strong>Discussion</strong> For the ransom scene, draw who expects to pay whom, then who actually pays. For the cave scene, have two students read Sam and Bill. Pause before Bill turns around and ask, “Who knows Johnny is there?”</aside>}
  </article>;
}
