type StoryWord = {
  word: string;
  partOfSpeech: string;
  meaning: string;
  definition: string;
};

export function ShortStoryVocabularyPages({ story, author, words, listPrintLabel = "Print Vocabulary List", onPrint }: {
  story: string;
  author?: string;
  listPrintLabel?: string;
  words: readonly StoryWord[];
  onPrint: (part: "list" | "sentences") => void;
}) {
  return <>
    <section className="literature-vocab-section sg-vocab-list">
      <div className="literature-vocab-section-heading"><div><span>{story.toUpperCase()}{author && ` · ${author.toUpperCase()}`} · {words.length} WORDS</span><h3>Vocabulary List</h3></div><button onClick={() => onPrint("list")}>{listPrintLabel}</button></div>
      <p className="instructions">Study the ten words, their Korean meanings, and English definitions.</p>
      <div className="vocab-table sg-vocab-table" role="table" aria-label={`${story} vocabulary`}>
        <div className="vocab-head" role="row"><b role="columnheader">No.</b><b role="columnheader">Word</b><b role="columnheader">English definition</b></div>
        {words.map((item, index) => <div className="vocab-row" role="row" key={item.word}><span role="cell">{index + 1}</span><strong role="cell">{item.word} <span lang="ko">({item.meaning})</span><small>{item.partOfSpeech}</small></strong><span role="cell">{item.definition}</span></div>)}
      </div>
    </section>
    <section className="sentence-section sg-sentence-section">
      <div className="literature-vocab-section-heading"><div><span>{story.toUpperCase()} · WRITING PRACTICE</span><h3>Make Your Own Sentences</h3></div><button onClick={() => onPrint("sentences")}>Print Sentence Practice</button></div>
      <p className="instructions">Write one complete original sentence using each word. Make the meaning clear in your sentence.</p>
      <div className="student-info"><span>Name: __________________________</span><span>Date: __________________</span></div>
      <div className="sentence-practice">{words.map((item, index) => <div className="sentence-row" key={item.word}><b>{index + 1}</b><strong>{item.word}</strong><span className="sentence-lines" /></div>)}</div>
    </section>
  </>;
}
