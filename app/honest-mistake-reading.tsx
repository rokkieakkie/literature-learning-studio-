const magazinePages = "https://www.4mykidz.com/wp-content/uploads/2017/11/HN2015_vk_com_englishmagazines.pdf#page=28&view=FitH&pagemode=none";

export function HonestMistakeReading() {
  return (
    <section className="full-material honest-reading" id="selected-material" aria-labelledby="honest-mistake-title">
      <div className="material-title-row">
        <div>
          <span>SHORT STORIES</span>
          <h2 id="honest-mistake-title">An Honest Mistake</h2>
          <p className="sg-author">Karen Meissner</p>
        </div>
      </div>
      <p className="honest-print-guide">Print pages 28–29.</p>
      <iframe
        title="An Honest Mistake — Highlights, November 2015, pages 28 and 29"
        src={magazinePages}
        className="honest-magazine-pages"
      />
      <p className="honest-source">
        <cite>Highlights</cite>, November 2015, pp. 28–29.{" "}
        <a href={magazinePages}>Open PDF</a>
      </p>
    </section>
  );
}
