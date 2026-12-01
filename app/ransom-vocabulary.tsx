import { LiteratureVocabularyTest } from "./literature-vocabulary-test";
import { ShortStoryVocabularyPages } from "./short-story-vocabulary-pages";

const words = [
  { word: "scheme", partOfSpeech: "noun", meaning: "계략, 속임수", definition: "A plan to get something, often by tricking someone." },
  { word: "ransom", partOfSpeech: "noun", meaning: "몸값", definition: "Money someone asks for before letting a captive go free." },
  { word: "provisions", partOfSpeech: "plural noun", meaning: "식량과 보급품", definition: "Food and other supplies kept for later use." },
  { word: "captive", partOfSpeech: "noun", meaning: "포로, 붙잡힌 사람", definition: "Someone who is held and cannot leave freely." },
  { word: "stealthy", partOfSpeech: "adjective", meaning: "남몰래 조용히 움직이는", definition: "Moving quietly and carefully to avoid being noticed." },
  { word: "reconnoitre", partOfSpeech: "verb", meaning: "정찰하다, 주변을 살피다", definition: "To look around an area to find out what is happening there." },
  { word: "peremptory", partOfSpeech: "adjective", meaning: "명령조의, 거절을 허용하지 않는", definition: "Demanding that someone obey without arguing." },
  { word: "concealed", partOfSpeech: "past participle", meaning: "숨겨진", definition: "Hidden so that others cannot see or find someone or something." },
  { word: "counter-proposition", partOfSpeech: "noun", meaning: "상대의 제안에 맞서 내놓는 제안", definition: "A different offer made in reply to someone’s first offer." },
  { word: "impudent", partOfSpeech: "adjective", meaning: "뻔뻔한, 버릇없는", definition: "Rude in a bold way that shows little respect." },
];

export type RansomVocabularyKind = "Vocabulary" | "Vocabulary Test";

export function RansomVocabulary({ kind, onPrint, onOpen }: {
  kind: RansomVocabularyKind;
  onPrint: (part: "vocabulary" | "list" | "sentences" | "test") => void;
  onOpen: (part: "Reading" | RansomVocabularyKind) => void;
}) {
  const isTest = kind === "Vocabulary Test";
  return <section id="selected-material" className={`full-material seventh-grade-material ${isTest ? "sg-vocabulary-test" : "ransom-reading ransom-vocabulary"}`} aria-label={`The Ransom of Red Chief · ${kind}`}>
    {!isTest && <style media="print">{`@page { size: A4 portrait; margin: 20mm 17mm 18mm; }`}</style>}
    <div className="level-row sg-material-switch" role="group" aria-label="The Ransom of Red Chief material controls">
      <button onClick={() => onOpen("Reading")}>Reading</button>
      {isTest && <button onClick={() => onOpen("Vocabulary")}>Vocabulary</button>}
      <button className={isTest ? "active" : undefined} aria-pressed={isTest} onClick={() => onOpen("Vocabulary Test")}>Vocabulary Test</button>
      {!isTest && <button onClick={() => onPrint("vocabulary")}>Print this material</button>}
    </div>
    {isTest ? <LiteratureVocabularyTest
      label="THE RANSOM OF RED CHIEF · O. HENRY"
      words={words.map(({ word }) => word)}
      question={<>Sam and Bill expect to collect a <strong>ransom</strong>. What <strong>counter-proposition</strong> does Mr. Dorset make, and why does Bill want to accept it? Use one detail from the story in your 2–3 sentence answer.</>}
      onPrint={() => onPrint("test")}
    /> : <ShortStoryVocabularyPages story="The Ransom of Red Chief" author="O. Henry" words={words} listPrintLabel="Print page 1" onPrint={onPrint} />}
  </section>;
}
