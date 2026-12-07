import { LiteratureVocabularyTest } from "./literature-vocabulary-test";
import { ShortStoryVocabularyPages } from "./short-story-vocabulary-pages";

const words = [
  { word: "uneasily", partOfSpeech: "adverb", meaning: "불안하게, 불편하게", definition: "In a worried or uncomfortable way." },
  { word: "annual", partOfSpeech: "adjective", meaning: "해마다 하는, 연례의", definition: "Happening once every year." },
  { word: "crave", partOfSpeech: "verb", meaning: "몹시 원하다, 갈망하다", definition: "To want something very much." },
  { word: "charity", partOfSpeech: "noun", meaning: "자선, 자선 단체의 도움", definition: "Help, such as food or money, given to people in need." },
  { word: "impudent", partOfSpeech: "adjective", meaning: "건방진, 무례한", definition: "Rude and not showing respect." },
  { word: "disconsolate", partOfSpeech: "adjective", meaning: "몹시 낙담한, 우울한", definition: "Very sad and disappointed, so that nothing makes you feel better." },
  { word: "anthem", partOfSpeech: "noun", meaning: "찬송가, 성가", definition: "A serious song of praise, often sung in a church." },
  { word: "impulse", partOfSpeech: "noun", meaning: "충동, 갑작스러운 마음", definition: "A sudden strong wish to do something." },
  { word: "ambition", partOfSpeech: "noun", meaning: "야망, 포부", definition: "A strong wish to achieve something in your life." },
  { word: "conquer", partOfSpeech: "verb", meaning: "이겨 내다, 정복하다", definition: "To defeat something or gain control over it." },
];

export type CopAndAnthemVocabularyKind = "Vocabulary" | "Vocabulary Test";

export function CopAndAnthemVocabulary({ kind, onPrint, onOpen }: {
  kind: CopAndAnthemVocabularyKind;
  onPrint: (part: "vocabulary" | "list" | "sentences" | "test") => void;
  onOpen: (part: "Reading" | CopAndAnthemVocabularyKind) => void;
}) {
  const isTest = kind === "Vocabulary Test";
  return <section id="selected-material" className={`full-material seventh-grade-material ${isTest ? "sg-vocabulary-test" : "ransom-reading ransom-vocabulary"}`} aria-label={`The Cop and the Anthem · ${kind}`}>
    {!isTest && <style media="print">{`@page { size: A4 portrait; margin: 20mm 17mm 18mm; }`}</style>}
    <div className="level-row sg-material-switch" role="group" aria-label="The Cop and the Anthem material controls">
      <button onClick={() => onOpen("Reading")}>Reading</button>
      {isTest && <button onClick={() => onOpen("Vocabulary")}>Vocabulary</button>}
      <button className={isTest ? "active" : undefined} aria-pressed={isTest} onClick={() => onOpen("Vocabulary Test")}>Vocabulary Test</button>
      {!isTest && <button onClick={() => onPrint("vocabulary")}>Print this material</button>}
    </div>
    {isTest ? <LiteratureVocabularyTest
      label="THE COP AND THE ANTHEM · O. HENRY"
      words={words.map(({ word }) => word)}
      question={<>Soapy <strong>craves</strong> three months in jail, but the church <strong>anthem</strong> gives him a sudden <strong>impulse</strong> to change. What happens right after he decides to change, and why is it ironic? Use one detail from the story in your 2–3 sentence answer.</>}
      onPrint={() => onPrint("test")}
    /> : <ShortStoryVocabularyPages story="The Cop and the Anthem" author="O. Henry" words={words} listPrintLabel="Print page 1" onPrint={onPrint} />}
  </section>;
}
