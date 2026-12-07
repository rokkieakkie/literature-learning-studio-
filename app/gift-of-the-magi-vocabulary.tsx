import { LiteratureVocabularyTest } from "./literature-vocabulary-test";
import { ShortStoryVocabularyPages } from "./short-story-vocabulary-pages";

const words = [
  { word: "shabby", partOfSpeech: "adjective", meaning: "낡은, 허름한", definition: "Old and worn out from a lot of use." },
  { word: "predominate", partOfSpeech: "verb", meaning: "우세하다, 대부분을 차지하다", definition: "To be the largest or most common part of something." },
  { word: "prosperity", partOfSpeech: "noun", meaning: "번영, 부유함", definition: "A time of having plenty of money and success." },
  { word: "agile", partOfSpeech: "adjective", meaning: "민첩한, 날렵한", definition: "Able to move quickly and easily." },
  { word: "cascade", partOfSpeech: "noun", meaning: "작은 폭포; 폭포처럼 쏟아지는 것", definition: "A small waterfall, or something that falls or hangs down like one." },
  { word: "falter", partOfSpeech: "verb", meaning: "멈칫하다, 머뭇거리다", definition: "To stop or hesitate for a moment because you feel unsure." },
  { word: "ransack", partOfSpeech: "verb", meaning: "샅샅이 뒤지다", definition: "To search a place very thoroughly, often making a mess." },
  { word: "generosity", partOfSpeech: "noun", meaning: "너그러움, 아낌없이 베풂", definition: "The quality of being willing to give money, time, or help to others." },
  { word: "immovable", partOfSpeech: "adjective", meaning: "움직이지 않는, 꼼짝 않는", definition: "Not moving at all; impossible to move." },
  { word: "sacrifice", partOfSpeech: "verb", meaning: "희생하다", definition: "To give up something you value for the sake of someone or something else." },
];

export type GiftOfTheMagiVocabularyKind = "Vocabulary" | "Vocabulary Test";

export function GiftOfTheMagiVocabulary({ kind, onPrint, onOpen }: {
  kind: GiftOfTheMagiVocabularyKind;
  onPrint: (part: "vocabulary" | "list" | "sentences" | "test") => void;
  onOpen: (part: "Reading" | GiftOfTheMagiVocabularyKind) => void;
}) {
  const isTest = kind === "Vocabulary Test";
  return <section id="selected-material" className={`full-material seventh-grade-material ${isTest ? "sg-vocabulary-test" : "ransom-reading ransom-vocabulary"}`} aria-label={`The Gift of the Magi · ${kind}`}>
    {!isTest && <style media="print">{`@page { size: A4 portrait; margin: 20mm 17mm 18mm; }`}</style>}
    <div className="level-row sg-material-switch" role="group" aria-label="The Gift of the Magi material controls">
      <button onClick={() => onOpen("Reading")}>Reading</button>
      {isTest && <button onClick={() => onOpen("Vocabulary")}>Vocabulary</button>}
      <button className={isTest ? "active" : undefined} aria-pressed={isTest} onClick={() => onOpen("Vocabulary Test")}>Vocabulary Test</button>
      {!isTest && <button onClick={() => onPrint("vocabulary")}>Print this material</button>}
    </div>
    {isTest ? <LiteratureVocabularyTest
      label="THE GIFT OF THE MAGI · O. HENRY"
      words={words.map(({ word }) => word)}
      question={<>Della and Jim each <strong>sacrifice</strong> their greatest treasure, and the narrator calls it an act of <strong>generosity</strong>. Why do their gifts turn out to be useless? Use one detail from the story in your 2–3 sentence answer.</>}
      onPrint={() => onPrint("test")}
    /> : <ShortStoryVocabularyPages story="The Gift of the Magi" author="O. Henry" words={words} listPrintLabel="Print page 1" onPrint={onPrint} />}
  </section>;
}
