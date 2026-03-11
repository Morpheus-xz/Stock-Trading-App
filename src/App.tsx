import "./App.css";

const quickSteps = [
  "Read the stock card to see the company name, ticker symbol, and price.",
  "Compare the daily change to understand whether the stock moved up or down.",
  "Build a watchlist before you try features like buying or selling.",
];

const sampleStocks = [
  {
    name: "Apple",
    symbol: "AAPL",
    price: "$196.20",
    change: "+1.8%",
    note: "A large technology company that many beginners already recognize.",
  },
  {
    name: "Microsoft",
    symbol: "MSFT",
    price: "$421.55",
    change: "+0.9%",
    note: "Often used as an example of a stable long-term stock.",
  },
  {
    name: "Tesla",
    symbol: "TSLA",
    price: "$177.40",
    change: "-2.1%",
    note: "Useful for showing that prices can move quickly in both directions.",
  },
];

const glossary = [
  {
    term: "Ticker Symbol",
    meaning: "A short code used to identify a stock, such as AAPL for Apple.",
  },
  {
    term: "Portfolio",
    meaning: "The collection of stocks or assets a person owns.",
  },
  {
    term: "Risk",
    meaning: "The chance that an investment may lose value.",
  },
];

function App() {
  return (
    <main className="app">
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">Beginner Friendly Stock Demo</p>
          <h1>Learn the basics of stock trading with a simple React project.</h1>
          <p className="hero__text">
            This version removes login, backend setup, and advanced flows. It is a
            clean starting point for learning React components, props, arrays, and
            styling.
          </p>
          <div className="hero__actions">
            <a href="#stocks" className="button button--primary">
              Explore Sample Stocks
            </a>
            <a href="#glossary" className="button button--secondary">
              Read Trading Terms
            </a>
          </div>
        </div>
        <div className="hero__panel">
          <h2>What this project teaches</h2>
          <ul>
            <li>How a React page is split into simple sections</li>
            <li>How arrays can be mapped into cards</li>
            <li>How CSS classes shape layout and color</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="section__heading">
          <p className="eyebrow">Quick Start</p>
          <h2>Three easy ideas to understand first</h2>
        </div>
        <div className="steps">
          {quickSteps.map((step, index) => (
            <article className="card card--step" key={step}>
              <span className="card__number">0{index + 1}</span>
              <p>{step}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="stocks">
        <div className="section__heading">
          <p className="eyebrow">Example Data</p>
          <h2>Sample stock cards</h2>
        </div>
        <div className="stock-grid">
          {sampleStocks.map((stock) => (
            <article className="card stock-card" key={stock.symbol}>
              <div className="stock-card__top">
                <div>
                  <h3>{stock.name}</h3>
                  <p>{stock.symbol}</p>
                </div>
                <span
                  className={
                    stock.change.startsWith("-")
                      ? "badge badge--down"
                      : "badge badge--up"
                  }
                >
                  {stock.change}
                </span>
              </div>
              <p className="stock-card__price">{stock.price}</p>
              <p className="stock-card__note">{stock.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--two-column">
        <article className="card">
          <p className="eyebrow">Practice Plan</p>
          <h2>How a beginner can use this app</h2>
          <ol className="ordered-list">
            <li>Open the page and scan the stock cards.</li>
            <li>Pick one stock and explain why its price may change.</li>
            <li>Edit the sample data in `App.tsx` and watch the page update.</li>
          </ol>
        </article>

        <article className="card">
          <p className="eyebrow">Next Small Improvements</p>
          <h2>Safe ideas for learning by building</h2>
          <ul className="plain-list">
            <li>Add a search box that filters the stock cards.</li>
            <li>Create a reusable `StockCard` component in a new file.</li>
            <li>Replace sample data with data from a simple local JSON file.</li>
          </ul>
        </article>
      </section>

      <section className="section" id="glossary">
        <div className="section__heading">
          <p className="eyebrow">Glossary</p>
          <h2>Common words beginners should know</h2>
        </div>
        <div className="glossary">
          {glossary.map((item) => (
            <article className="card glossary__item" key={item.term}>
              <h3>{item.term}</h3>
              <p>{item.meaning}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
