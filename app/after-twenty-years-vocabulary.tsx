import { LiteratureVocabularyTest } from "./literature-vocabulary-test";
import { ShortStoryVocabularyPages } from "./short-story-vocabulary-pages";

const words = [
  { word: "habitual", partOfSpeech: "adjective", meaning: "습관적인", definition: "Done regularly or often, as a habit." },
  { word: "intricate", partOfSpeech: "adjective", meaning: "복잡한, 정교한", definition: "Having many small parts or details that fit together." },
  { word: "stalwart", partOfSpeech: "adjective", meaning: "건장한, 튼튼한", definition: "Strong, sturdy, and solidly built." },
  { word: "vicinity", partOfSpeech: "noun", meaning: "부근, 근처", definition: "The area around or near a particular place." },
  { word: "reassuringly", partOfSpeech: "adverb", meaning: "안심시키듯이", definition: "In a way that makes someone feel less worried." },
  { word: "destiny", partOfSpeech: "noun", meaning: "운명", definition: "What will happen to a person in the future; fate." },
  { word: "correspond", partOfSpeech: "verb", meaning: "서신을 주고받다", definition: "To keep in touch with someone by writing letters." },
  { word: "plodder", partOfSpeech: "noun", meaning: "꾸준하지만 느리게 일하는 사람", definition: "A person who works slowly and steadily, without much excitement." },
  { word: "egotism", partOfSpeech: "noun", meaning: "자만심, 자기중심성", definition: "Thinking too much about yourself and how important you are." },
  { word: "simultaneously", partOfSpeech: "adverb", meaning: "동시에", definition: "At exactly the same time." },
];

export type AfterTwentyYearsVocabularyKind = "Vocabulary" | "Vocabulary Test";

export function AfterTwentyYearsVocabulary({ kind, onPrint, onOpen }: {
  kind: AfterTwentyYearsVocabularyKind;
  onPrint: (part: "vocabulary" | "list" | "sentences" | "test") => void;
  onOpen: (part: "Reading" | AfterTwentyYearsVocabularyKind) => void;
}) {
  const isTest = kind === "Vocabulary Test";
  return <section id="selected-material" className={`full-material seventh-grade-material ${isTest ? "sg-vocabulary-test" : "ransom-reading ransom-vocabulary"}`} aria-label={`After Twenty Years · ${kind}`}>
    {!isTest && <style media="print">{`@page { size: A4 portrait; margin: 20mm 17mm 18mm; }`}</style>}
    <div className="level-row sg-material-switch" role="group" aria-label="After Twenty Years material controls">
      <button onClick={() => onOpen("Reading")}>Reading</button>
      {isTest && <button onClick={() => onOpen("Vocabulary")}>Vocabulary</button>}
      <button className={isTest ? "active" : undefined} aria-pressed={isTest} onClick={() => onOpen("Vocabulary Test")}>Vocabulary Test</button>
      {!isTest && <button onClick={() => onPrint("vocabulary")}>Print this material</button>}
    </div>
    {isTest ? <LiteratureVocabularyTest
      label="AFTER TWENTY YEARS · O. HENRY"
      words={words.map(({ word }) => word)}
      question={<>Bob calls Jimmy a <strong>plodder</strong>, and his <strong>egotism</strong> grows as he talks about his success. What does Bob not realize about the policeman he talks to at the start? Use one detail from the story in your 2–3 sentence answer.</>}
      onPrint={() => onPrint("test")}
    /> : <ShortStoryVocabularyPages story="After Twenty Years" author="O. Henry" words={words} listPrintLabel="Print page 1" onPrint={onPrint} />}
  </section>;
}
