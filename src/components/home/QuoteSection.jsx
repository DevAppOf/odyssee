import { useState } from "react";
import { quotes } from "../../data/quotes";

// Tire un index au hasard, différent de celui à exclure
function indexAleatoire(exclu) {
  let index;
  do {
    index = Math.floor(Math.random() * quotes.length);
  } while (index === exclu);
  return index;
}
function QuoteSection() {
  const [index, setIndex] = useState(() => indexAleatoire(-1));

  const citation = quotes[index];
  return (
    <section className="citation" id="inspiration">
      <span className="infini" aria-hidden="true">∞</span>
      <blockquote>
          « {citation.text} »
          {citation.author && (
          <p className="blockquote-footer">{citation.author}</p>
          )}
      </blockquote>
      <button
        className="btn btn-outline-primary"
        onClick={() => setIndex(indexAleatoire(index))}
      >
        Nouvelle citation
       </button> <br/>
      <p>Partez curiosité en tête</p>
    </section>
  )
}

export default QuoteSection
