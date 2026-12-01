import type { ReactNode } from "react";

export function LiteratureVocabularyTest({ label, words, question, onPrint }: {
  label: string;
  words: readonly string[];
  question: ReactNode;
  onPrint: () => void;
}) {
  return (
    <section className="literature-vocab-section vocab-test-sheet one-page-vocab-test-material">
      <div className="literature-vocab-section-heading">
        <div><span>{label}</span><h3>Vocabulary Test</h3></div>
        <button onClick={onPrint}>Print Vocabulary Test</button>
      </div>
      <div className="student-info">
        <span>Name: __________________________</span>
        <span>Date: __________________</span>
      </div>
      <div className="vocabulary-test">
        <section className="test-part">
          <span>PART A</span><h3>Write the English Definition</h3>
          <p>Write the English definition of each word.</p>
          {words.slice(0, 5).map((word, index) => (
            <div className="test-word" key={word}><b>{index + 1}. {word}</b><span className="sentence-lines" /></div>
          ))}
        </section>
        <section className="test-part">
          <span>PART B</span><h3>Make Your Own Sentences</h3>
          <p>Write one complete original sentence using each word.</p>
          {words.slice(5).map((word, index) => (
            <div className="test-word" key={word}><b>{index + 6}. {word}</b><span className="sentence-lines" /></div>
          ))}
        </section>
        <section className="test-part part-c">
          <span>PART C</span><h3>Short Answer</h3>
          <p>{question}</p>
          <div className="writing-lines long-answer" />
        </section>
      </div>
    </section>
  );
}
